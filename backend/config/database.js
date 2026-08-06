const dns = require('dns');
const mongoose = require('mongoose');

/**
 * Windows quirk: Node's c-ares resolver (used for DNS *service* records, which
 * the MongoDB driver needs for `mongodb+srv://` URIs) sometimes boots pointed
 * at a dead 127.0.0.1 resolver picked up from a virtual/VPN adapter. The OS
 * resolver (getaddrinfo) is unaffected, so hostnames still resolve for the
 * app, but SRV lookups fail with ECONNREFUSED.
 *
 * If every configured c-ares server is loopback, repoint it at public
 * resolvers. This only fires when the resolver is actually broken, so it is a
 * no-op on healthy machines. Override via DNS_SERVERS to force a specific list.
 */
function ensureWorkingResolver() {
  if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(',').map((s) => s.trim()));
    return;
  }
  const servers = dns.getServers();
  const allLoopback = servers.length && servers.every((s) => s.startsWith('127.'));
  if (allLoopback) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
}

ensureWorkingResolver();

/**
 * Connect to MongoDB. Uses process.env.MONGO_URI (see .env.example).
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
