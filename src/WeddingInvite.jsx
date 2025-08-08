import React, { useEffect, useState } from "react";

export default function WeddingInvite() {
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const targetDate = new Date("2025-10-04T12:30:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setCountdown("Уже наступил наш день! 💍");
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdown(`До свадьбы осталось: ${days} д. ${hours} ч. ${minutes} м. ${seconds} с.`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-rose-200 text-gray-800 p-6 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 mt-10">
        <h1 className="text-4xl font-bold text-center mb-4">Александр и Юлия</h1>
        <p className="text-center text-lg mb-4">С радостью приглашаем вас на наш день свадьбы</p>

        <div className="text-center text-rose-600 font-semibold text-lg mb-6">
          {countdown}
        </div>

        <div className="text-center mb-6">
          <p className="text-xl font-semibold">Дата:</p>
          <p className="text-lg">4 октября 2025 года</p>
          <p className="text-xl font-semibold mt-4">Время ЗАГСа:</p>
          <p className="text-lg">12:30 (точное время уточняется)</p>
          <p className="text-xl font-semibold mt-4">Место праздника:</p>
          <p className="text-lg">Коттедж в Московской области, Одинцово (адрес будет позже)</p>
        </div>

        <p className="text-center italic mb-6">
          Нам будет очень приятно разделить этот особенный день с вами.
          Пожалуйста, подтвердите своё присутствие, чтобы мы всё спланировали с любовью и заботой ❤️
        </p>

        <div className="flex justify-center">
          <a
            href="https://t.me/your_username_here"
            target="_blank"
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-xl transition"
          >
            Подтвердить участие (Telegram)
          </a>
        </div>
      </div>

      <footer className="mt-10 text-sm text-gray-600">
        С любовью, Александр и Юлия
      </footer>
    </div>
  );
}
