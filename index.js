function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), delay);
  });
}

// 2. Масив із 5 промісів з різними значеннями та затримками
const promises = [
  delayedPromise("Проміс 1", 1000),
  delayedPromise("Проміс 2", 3000),
  delayedPromise("Проміс 3", 1500),
  delayedPromise("Проміс 4", 2500),
  delayedPromise("Проміс 5", 500),
];

// 3. Promise.all — виконує всі проміси одночасно
Promise.all(promises)
  .then((results) => {
    console.log("✅ Усі проміси виконано!");
    console.log("Результати:", results);
  })
  .catch((error) => {
    console.error("❌ Помилка:", error);
  });


  function randomDelay(value) {
    const delay = Math.floor(Math.random() * 4000) + 1000; // 1000–5000 мс
    return new Promise((resolve) => {
      setTimeout(() => resolve(`${value} (затримка ${delay} мс)`), delay);
    });
  }

  // 2. Масив із 5 промісів
  const racePromises = [
    randomDelay("Проміс A"),
    randomDelay("Проміс B"),
    randomDelay("Проміс C"),
    randomDelay("Проміс D"),
    randomDelay("Проміс E"),
  ];

  // 3. Promise.race — повертає результат найшвидшого проміса
  Promise.race(racePromises)
    .then((winner) => {
      console.log("🏁 Найшвидший проміс:", winner);
    })
    .catch((error) => {
      console.error("❌ Помилка:", error);
    });