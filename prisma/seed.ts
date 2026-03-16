import "dotenv/config";
import { PrismaClient } from "../src/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // --- Categories ---
  const sensors = await prisma.category.upsert({
    where: { slug: "sensors" },
    update: {},
    create: { name: "Sensors & Modules", slug: "sensors", description: "Temperature, humidity, motion, ultrasonic and various environmental sensors." },
  });

  const microcontrollers = await prisma.category.upsert({
    where: { slug: "microcontrollers" },
    update: {},
    create: { name: "Microcontrollers", slug: "microcontrollers", description: "Arduino, ESP32, Raspberry Pi Pico and other embedded development boards." },
  });

  const passives = await prisma.category.upsert({
    where: { slug: "passive-components" },
    update: {},
    create: { name: "Passive Components", slug: "passive-components", description: "Resistors, capacitors, inductors, and other fundamental electronic parts." },
  });

  const ics = await prisma.category.upsert({
    where: { slug: "integrated-circuits" },
    update: {},
    create: { name: "Integrated Circuits", slug: "integrated-circuits", description: "Op-amps, voltage regulators, motor drivers, and logic ICs." },
  });

  const displays = await prisma.category.upsert({
    where: { slug: "displays" },
    update: {},
    create: { name: "Displays & LEDs", slug: "displays", description: "OLED screens, LCD modules, LED strips, and indicator lights." },
  });

  const connectors = await prisma.category.upsert({
    where: { slug: "connectors-cables" },
    update: {},
    create: { name: "Connectors & Cables", slug: "connectors-cables", description: "Jumper wires, USB cables, headers, and breadboard accessories." },
  });

  console.log("✅ Categories seeded");

  // --- Products ---
  const products = [
    // Sensors
    { name: "DHT22 Temperature & Humidity Sensor", slug: "dht22-temp-humidity", description: "High-precision digital temperature and humidity sensor with single-wire interface. Operating range: -40°C to 80°C, 0-100% RH.", price: 8.99, stock: 150, categoryId: sensors.id, images: ["https://placehold.co/400x400/1a1a2e/00d4ff?text=DHT22"] },
    { name: "HC-SR04 Ultrasonic Distance Sensor", slug: "hc-sr04-ultrasonic", description: "Measure distance from 2cm to 400cm with high accuracy using ultrasonic waves. 5V compatible with trigger and echo pins.", price: 3.49, stock: 200, categoryId: sensors.id, images: ["https://placehold.co/400x400/1a1a2e/00d4ff?text=HC-SR04"] },
    { name: "MPU-6050 6-Axis Accelerometer Gyroscope", slug: "mpu6050-accelerometer", description: "6-axis motion tracking with digital output via I2C. Includes 3-axis accelerometer and 3-axis gyroscope on a single chip.", price: 5.99, stock: 120, categoryId: sensors.id, images: ["https://placehold.co/400x400/1a1a2e/00d4ff?text=MPU6050"] },
    { name: "BMP280 Barometric Pressure Sensor", slug: "bmp280-pressure", description: "High-precision barometric pressure and temperature sensor with I2C/SPI interface. Perfect for weather stations and altitude tracking.", price: 4.29, stock: 90, categoryId: sensors.id, images: ["https://placehold.co/400x400/1a1a2e/00d4ff?text=BMP280"] },

    // Microcontrollers
    { name: "Arduino Uno R3 ATmega328P", slug: "arduino-uno-r3", description: "The legendary Arduino Uno R3 based on ATmega328P. 14 digital I/O pins, 6 analog inputs, USB-B connection, and 16MHz clock speed.", price: 24.99, stock: 75, categoryId: microcontrollers.id, images: ["https://placehold.co/400x400/1a2e1a/00ff88?text=Arduino+Uno"] },
    { name: "ESP32-WROOM-32 Development Board", slug: "esp32-wroom-32", description: "Dual-core 240MHz processor with integrated Wi-Fi, Bluetooth, and BLE. 4MB flash, 520KB SRAM. The ultimate IoT development board.", price: 12.99, stock: 100, categoryId: microcontrollers.id, images: ["https://placehold.co/400x400/1a2e1a/00ff88?text=ESP32"] },
    { name: "Raspberry Pi Pico W", slug: "rpi-pico-w", description: "RP2040 microcontroller with built-in Wi-Fi. Dual-core ARM Cortex-M0+ at 133MHz, 264KB SRAM, 2MB flash. MicroPython & C/C++ support.", price: 9.99, stock: 60, categoryId: microcontrollers.id, images: ["https://placehold.co/400x400/1a2e1a/00ff88?text=Pico+W"] },
    { name: "STM32F103C8T6 Blue Pill Board", slug: "stm32-blue-pill", description: "ARM Cortex-M3 based STM32 development board. 72MHz clock, 64KB flash, 20KB SRAM. Professional-grade embedded development.", price: 6.49, stock: 80, categoryId: microcontrollers.id, images: ["https://placehold.co/400x400/1a2e1a/00ff88?text=STM32"] },

    // Passive Components
    { name: "100-Piece Resistor Assortment Kit", slug: "resistor-kit-100", description: "100-piece through-hole resistor kit spanning 10Ω to 1MΩ. 1/4W carbon film, 5% tolerance. Essential for any electronics project.", price: 6.99, stock: 300, categoryId: passives.id, images: ["https://placehold.co/400x400/2e2e1a/ffdd00?text=Resistors"] },
    { name: "Ceramic Capacitor Kit (50 pcs)", slug: "ceramic-capacitor-kit", description: "50-piece ceramic capacitor assortment from 10pF to 100nF. Perfect for decoupling, filtering, and timing circuits.", price: 4.99, stock: 250, categoryId: passives.id, images: ["https://placehold.co/400x400/2e2e1a/ffdd00?text=Capacitors"] },
    { name: "Electrolytic Capacitor Set 1µF-1000µF", slug: "electrolytic-capacitor-set", description: "30-piece electrolytic capacitor set ranging from 1µF to 1000µF. Various voltage ratings up to 50V. Ideal for power supply filtering.", price: 7.49, stock: 180, categoryId: passives.id, images: ["https://placehold.co/400x400/2e2e1a/ffdd00?text=Electrolytic"] },

    // ICs
    { name: "L298N Dual H-Bridge Motor Driver", slug: "l298n-motor-driver", description: "Dual full-bridge motor driver IC. Drive 2 DC motors or 1 stepper motor with 2A per channel. Built-in 5V regulator.", price: 7.99, stock: 110, categoryId: ics.id, images: ["https://placehold.co/400x400/2e1a2e/ff00ff?text=L298N"] },
    { name: "LM7805 Voltage Regulator (5-pack)", slug: "lm7805-regulator-5pack", description: "5-pack of LM7805 TO-220 linear voltage regulators. Input: 7-35V, Output: 5V@1.5A. Essential for powering 5V circuits from higher voltage sources.", price: 3.99, stock: 400, categoryId: ics.id, images: ["https://placehold.co/400x400/2e1a2e/ff00ff?text=LM7805"] },
    { name: "NE555 Timer IC (10-pack)", slug: "ne555-timer-10pack", description: "10-pack of versatile NE555 timer ICs. Supports monostable, astable, and bistable modes. The most iconic chip in electronics history.", price: 2.99, stock: 500, categoryId: ics.id, images: ["https://placehold.co/400x400/2e1a2e/ff00ff?text=NE555"] },

    // Displays
    { name: "0.96\" OLED Display Module (I2C)", slug: "oled-096-i2c", description: "128x64 pixel OLED display with I2C interface. SSD1306 driver, 3.3V/5V compatible. Ultra-thin, high contrast, and low power.", price: 6.49, stock: 130, categoryId: displays.id, images: ["https://placehold.co/400x400/1a1a2e/00ffff?text=OLED"] },
    { name: "16x2 LCD Display with I2C Adapter", slug: "lcd-16x2-i2c", description: "Classic 16x2 character LCD display bundled with PCF8574 I2C adapter. Blue backlight, white characters. Only requires 2 I2C pins.", price: 5.99, stock: 90, categoryId: displays.id, images: ["https://placehold.co/400x400/1a1a2e/00ffff?text=LCD+16x2"] },
    { name: "WS2812B RGB LED Strip (1 Meter, 60 LEDs)", slug: "ws2812b-led-strip-1m", description: "1-meter individually addressable RGB LED strip with 60 WS2812B LEDs. 5V power, single data pin control. Create stunning lighting effects.", price: 11.99, stock: 70, categoryId: displays.id, images: ["https://placehold.co/400x400/1a1a2e/00ffff?text=WS2812B"] },

    // Connectors
    { name: "Solderless Breadboard 830 Points", slug: "breadboard-830", description: "Full-size 830 tie-point solderless breadboard. ABS plastic base with nickel-plated phosphor bronze contacts. Essential for prototyping.", price: 4.49, stock: 200, categoryId: connectors.id, images: ["https://placehold.co/400x400/1a2e2e/00ff99?text=Breadboard"] },
    { name: "Jumper Wire Kit (120 pcs M-M/M-F/F-F)", slug: "jumper-wire-kit-120", description: "120-piece jumper wire assortment with 40 male-male, 40 male-female, and 40 female-female Dupont wires. 20cm length.", price: 5.99, stock: 250, categoryId: connectors.id, images: ["https://placehold.co/400x400/1a2e2e/00ff99?text=Jumpers"] },
    { name: "USB-C to Micro USB Cable (30cm)", slug: "usb-c-micro-30cm", description: "30cm high-quality USB-C to Micro USB cable. Data transfer and charging supported. Perfect for connecting development boards.", price: 3.49, stock: 300, categoryId: connectors.id, images: ["https://placehold.co/400x400/1a2e2e/00ff99?text=USB+Cable"] },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  console.log(`✅ ${products.length} products seeded`);
  console.log("🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
