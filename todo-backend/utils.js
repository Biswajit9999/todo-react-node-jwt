// NeDB's API is callback-based (it's an older library). These small wrappers
// let the rest of the codebase use clean async/await instead of nested callbacks.

const findOne = (store, query) =>
  new Promise((resolve, reject) => {
    store.findOne(query, (err, doc) => (err ? reject(err) : resolve(doc)));
  });

const find = (store, query = {}) =>
  new Promise((resolve, reject) => {
    store.find(query, (err, docs) => (err ? reject(err) : resolve(docs)));
  });

const insert = (store, doc) =>
  new Promise((resolve, reject) => {
    store.insert(doc, (err, newDoc) => (err ? reject(err) : resolve(newDoc)));
  });

const update = (store, query, changes, options = {}) =>
  new Promise((resolve, reject) => {
    store.update(query, changes, options, (err, numAffected) =>
      err ? reject(err) : resolve(numAffected)
    );
  });

const remove = (store, query, options = {}) =>
  new Promise((resolve, reject) => {
    store.remove(query, options, (err, numRemoved) =>
      err ? reject(err) : resolve(numRemoved)
    );
  });

module.exports = { findOne, find, insert, update, remove };
