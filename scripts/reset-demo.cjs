const { openDB, deleteDB } = require('idb');
// Lightweight reset — clears the demo IndexedDB database.
(async () => {
  try {
    await deleteDB('hotelpro-demo');
    console.log('Demo data reset. Refresh the app.');
  } catch (e) {
    console.error('Reset failed:', e.message);
  }
})();
