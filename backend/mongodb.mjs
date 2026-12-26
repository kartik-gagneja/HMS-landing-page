import { createHash } from 'node:crypto';
import { MongoClient } from 'mongodb';

const databaseName = 'HMS_landing_page';
const windowMs = 10 * 60 * 1000;
class QuotaExceeded extends Error {}

export async function openMongo(uri) {
  const client = new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 6000 });
  const db = client.db(databaseName);
  const enquiries = db.collection('enquiries');
  const limits = db.collection('enquiry_limits');
  try {
    // Creating indexes also initializes empty collections on a new Atlas database.
    await enquiries.createIndexes([
      { key: { submission_key: 1 }, unique: true },
      { key: { created_at: -1 } },
      { key: { notification: 1, retry_at: 1 } },
    ]);
    await limits.createIndex({ expires: 1 }, { expireAfterSeconds: 0 });
  } catch (error) {
    await client.close();
    throw error;
  }

  // Serialize simultaneous requests for the same source or email within the transaction.
  async function reserve(session, key, maximum, now) {
    const cutoff = new Date(now.getTime() - windowMs);
    const bucket = await limits.findOneAndUpdate({ _id: key }, [
      { $set: {
        expires: new Date(now.getTime() + windowMs),
        times: { $concatArrays: [
          { $filter: { input: { $ifNull: ['$times', []] }, cond: { $gt: ['$$this', cutoff] } } },
          [now],
        ] },
      } },
    ], { session, upsert: true, returnDocument: 'after' });
    if (bucket.times.length > maximum) throw new QuotaExceeded();
  }

  async function save(values) {
    const filter = { submission_key: values.key };
    const emailKey = createHash('sha256').update(values.email.toLowerCase()).digest('hex');
    const record = {
      _id: values.id, id: values.id, ...filter,
      created_at: new Date(), status: 'new',
      hotel_name: values.hotelName, contact_name: values.contactName, room_count: values.rooms,
      email: values.email, phone: values.phone, enquiry_type: values.type, message: values.message,
      notification: 'pending', retry_at: new Date(), attempts: 0,
    };
    try {
      return await client.withSession(session => session.withTransaction(async () => {
        const previous = await enquiries.findOne(filter, { session });
        if (previous) return { record: previous, fresh: false };
        await reserve(session, 'source:' + values.source, 10, record.created_at);
        await reserve(session, 'email:' + emailKey, 5, record.created_at);
        await enquiries.insertOne(record, { session });
        return { record, fresh: true };
      }, { writeConcern: { w: 'majority' }, timeoutMS: 10000 }));
    } catch (error) {
      if (error instanceof QuotaExceeded) return { fresh: false };
      if (error.code === 11000) {
        const previous = await enquiries.findOne(filter);
        if (previous) return { record: previous, fresh: false };
      }
      throw error;
    }
  }

  return {
    save,
    close: () => client.close(),
    claim(id) {
      return enquiries.findOneAndUpdate(
        { ...(id ? { _id: id } : {}), notification: 'pending', retry_at: { $lte: new Date() } },
        { $inc: { attempts: 1 }, $set: { retry_at: new Date(Date.now() + 120000) } },
        { sort: { retry_at: 1 }, returnDocument: 'after' },
      );
    },
    retry(row, seconds) {
      return enquiries.updateOne(
        { _id: row.id, attempts: row.attempts, notification: 'pending' },
        { $set: { retry_at: new Date(Date.now() + seconds * 1000) } },
      );
    },
    accept(row, providerId) {
      return enquiries.updateOne({ _id: row.id }, { $set: {
        notification: 'accepted', provider_id: providerId, notified_at: new Date(), retry_at: null,
      } });
    },
  };
}
