# 🏰 คู่มือเจาะลึกโค้ดทีละขั้นตอน: React Castle Rooms (Pokemon Rescue Mission)

เอกสารนี้รวบรวม**โค้ดจริงทุกขั้นตอน (ขั้นตอนที่ 1 - 9)** พร้อมคำอธิบายการทำงานแต่ละบรรทัดอย่างละเอียด สำหรับการทบทวนและการเรียนรู้

---

## 📌 สรุป State สำคัญใน `App.jsx` ที่ขับเคลื่อนทั้งระบบ

```jsx
// 1. เก็บข้อความคำถามจากนอกปราสาท และคำตอบจากห้องลับ
const [question, setQuestion] = useState("");
const [answer, setAnswer] = useState("");

// 2. ควบคุมการเรียกโปเกมอน 4 ตัว (false = อยู่ตัวเดียว, true = พาเพื่อนมา 4 ตัว)
const [isReinforced, setIsReinforced] = useState(false);

// 3. ควบคุมสถานะของยาน ('none' | 'building' | 'ready' | 'inside' | 'entered' | 'escaped')
const [podStatus, setPodStatus] = useState("none");

// 4. เก็บตัวเลขเปอร์เซ็นต์ตอนสร้างยาน (0 - 100)
const [buildProgress, setBuildProgress] = useState(0);
```

---

## 🚀 เจาะลึกโค้ดทีละขั้นตอน (Step-by-Step with Code)

---

### 🟢 ขั้นตอนที่ 1 & 2: พิมพ์ `help` แล้วปุ่มสีฟ้าปรากฏใต้ Pikachu

#### 📄 ไฟล์: `src/App.jsx`

```jsx
{!isReinforced ? (
  <>
    {/* แสดง Pikachu ตัวเดียวด้านนอกปราสาท */}
    <PokemonApi hasBorder={false} />

    {/* ตรวจสอบว่าใน answer มีคำว่า help หรือไม่ (ไม่สนตัวพิมพ์เล็ก/ใหญ่) */}
    {answer.toLowerCase().includes("help") && (
      <div className="flex flex-col items-center gap-2 mt-2">
        <p className="text-yellow-400 font-bold text-base">
          Help signal received from inside!
        </p>
        <button
          onClick={() => setIsReinforced(true)}
          className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
        >
          Call for Reinforcements!
        </button>
      </div>
    )}
  </>
) : ( ... )}
```

#### 🔍 คำอธิบายโค้ด:
1. `answer.toLowerCase().includes("help")`: แปลงข้อความที่พิมพ์จากห้อง SecretRoom ให้เป็นตัวพิมพ์เล็ก แล้วตรวจว่ามีคำว่า `"help"` หรือไม่
2. `&&`: เป็น **Logical AND Short-circuit** ถ้าเงื่อนไขข้างหน้าเป็นจริง จะแสดงกล่องข้อความและปุ่มสีฟ้า
3. `onClick={() => setIsReinforced(true)}`: เมื่อผู้ใช้คลิกปุ่มสีฟ้า จะเปลี่ยน State `isReinforced` เป็น `true` เพื่อไปสู่ขั้นตอนถัดไป

---

### 🟢 ขั้นตอนที่ 3: สุ่มเรียกเพื่อนเข้าทีม (พร้อมระบบโปเกมอนระดับพระเจ้า God Tier)

#### 📄 ไฟล์: `src/App.jsx`

```jsx
// 3 โปเกมอนระดับเทพ/พระเจ้า
const godPokemonList = ["arceus", "rayquaza", "mewtwo"];
const godInTeam = team.find((name) => godPokemonList.includes(name));

// ฟังก์ชันสุ่มโปเกมอน
const handleAddPokemon = () => {
  const pokemonPool = [
    "arceus",      // 👑 เทพพระเจ้าผู้สร้างโลกโปเกมอน
    "rayquaza",    // 👑 เทพมังกรฟ้า
    "mewtwo",      // 👑 เทพพลังจิต
    "bulbasaur", "charmander", "squirtle", "eevee", "snorlax",
    "gengar", "lucario", "jigglypuff", "dragonite", "psyduck",
    "meowth", "gyarados", "lapras", "ditto", "vaporeon"
  ];

  if (team.length < 4) {
    const available = pokemonPool.filter((name) => !team.includes(name));
    const randomIndex = Math.floor(Math.random() * available.length);
    const randomPokemon = available[randomIndex];

    if (randomPokemon) {
      setTeam((prev) => [...prev, randomPokemon]);
    }
  }
};
```

```jsx
{/* ⚡ พลังเทพ: ถ้าในทีมสุ่มได้โปเกมอนระดับพระเจ้า (Arceus / Rayquaza / Mewtwo) */}
{godInTeam && (
  <div className="flex flex-col items-center gap-2 p-3 bg-amber-500/20 border-2 border-amber-400 rounded-2xl animate-pulse">
    <p className="text-amber-300 font-extrabold text-sm sm:text-base">
      👑 GOD TIER SUMMONED: {godInTeam.toUpperCase()}!
    </p>
    <button
      onClick={() => setPodStatus("escaped")}
      className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-500 hover:to-yellow-500 active:scale-95 text-slate-950 font-black py-3 px-8 rounded-xl shadow-xl transition-all cursor-pointer text-base sm:text-lg animate-bounce border border-yellow-200"
    >
      ✨ God Power: Instant Escape! (พาหนีทันที ⚡)
    </button>
  </div>
)}
```

#### 🔍 คำอธิบายโค้ด:
1. **3 โปเกมอนระดับเทพ:** ประกอบด้วย `Arceus` (พระเจ้าผู้สร้าง), `Rayquaza` (เทพมังกรฟ้า), และ `Mewtwo` (เทพพลังจิต)
2. **ระบบ Instant Escape:** หากสุ่มได้ตัวใดตัวหนึ่งใน 3 ตัวนี้ กรอบสีทองออร่าจะปรากฏขึ้นพร้อมปุ่มพิเศษ **"✨ God Power: Instant Escape!"** ให้ผู้ใช้กดเพื่อวาร์ปช่วยตัวประกันและฉลองชัยชนะทันทีโดยไม่ต้องรอครบ 4 ตัวหรือไม่ต้องสร้างยานครับ! ⚡👑

---

### 🟢 ขั้นตอนที่ 4: ฟังก์ชันจับเวลา และ ป๊อปอัป Progress Bar (0% - 100%)

#### 📄 ไฟล์: `src/App.jsx`

```jsx
// ฟังก์ชันนับเปอร์เซ็นต์
const handleBuildPod = () => {
  setPodStatus("building");
  setBuildProgress(0);

  const interval = setInterval(() => {
    setBuildProgress((prev) => {
      if (prev >= 100) {
        clearInterval(interval);  // หยุดตัวนับเวลา
        setPodStatus("ready");     // เปลี่ยนสถานะเป็นสร้างเสร็จ
        return 100;
      }
      return prev + 10;           // เพิ่มขึ้นทีละ 10% ทุก 200ms
    });
  }, 200);
};
```

```jsx
{/* ส่วนแสดง Pop-up หน้าต่างโหลดกลางจอ */}
{podStatus === "building" && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
    <div className="border-2 border-yellow-500 rounded-2xl bg-slate-900 p-8 flex flex-col items-center gap-4 w-80 shadow-2xl">
      <p className="text-yellow-400 font-bold text-xl">
        Building Escape Pod...
      </p>

      {/* หลอด Progress Bar สีเหลือง */}
      <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
        <div
          className="bg-yellow-400 h-full transition-all duration-200"
          style={{ width: `${buildProgress}%` }}
        />
      </div>

      <p className="text-white font-bold text-xl">{buildProgress}%</p>
    </div>
  </div>
)}
```

#### 🔍 คำอธิบายโค้ด:
1. `fixed inset-0 bg-black/70`: ทำให้ฉากหลังสีดำขยายคลุมทั้งหน้าจอ และอยู่ตรงกลางด้วย `flex items-center justify-center`
2. `style={{ width: `${buildProgress}%` }}`: ขยายความกว้างของหลอดสีเหลืองแบบ Dynamic ตามค่าเปอร์เซ็นต์ 0% ถึง 100%

---

### 🟢 ขั้นตอนที่ 5: ยานสร้างเสร็จอยู่นอกปราสาท ("All aboard the Escape Pod!")

#### 📄 ไฟล์: `src/App.jsx`

```jsx
{podStatus === "ready" && (
  <div className="border-2 border-yellow-500 rounded-2xl bg-slate-900/90 p-6 flex flex-col items-center gap-3 shadow-lg">
    <p className="text-yellow-400 font-bold text-base">
      All aboard the Escape Pod!
    </p>
    <div className="flex gap-4 sm:gap-6 items-center justify-center">
      {["pikachu", "bulbasaur", "charmander", "squirtle"].map((name) => (
        <PokemonApi
          key={name}
          defaultPokemon={name}
          hasBorder={false}
          imageSize="h-16 w-16"
        />
      ))}
    </div>
  </div>
)}
```

#### 🔍 คำอธิบายโค้ด:
* เมื่อ `buildProgress` ถึง 100% ป๊อปอัปจะหายไป และถูกแทนที่ด้วยกล่องยานกรอบสีเหลืองทองที่บรรจุ 4 โปเกมอนไว้ข้างใน

---

### 🟢 ขั้นตอนที่ 6: สัญญาณกะพริบ และปุ่มม่วง "Call the Pod!" ในห้อง SecretRoom

#### 📄 ไฟล์: `src/components/09_SecretRoom.jsx`

```jsx
{/* เมื่อยานสร้างเสร็จอยู่ข้างนอก -> แสดงสัญญาณเตือนและปุ่มม่วง */}
{podStatus === "ready" && (
  <div className="flex flex-col items-center gap-2">
    <p className="text-purple-300 animate-pulse text-sm font-semibold">
      You sense something just outside
    </p>
    <button
      onClick={() => setPodStatus("inside")}
      className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
    >
      Call the Pod!
    </button>
  </div>
)}
```

#### 🔍 คำอธิบายโค้ด:
1. `animate-pulse`: ทำเอฟเฟกต์ตัวหนังสือสีม่วงกะพริบแวบๆ
2. `onClick={() => setPodStatus("inside")}`: ส่งคำสั่งเปลี่ยนสถานะเป็น `"inside"` เพื่อดึงยานเข้ามาในห้องลับ

---

### 🟢 ขั้นตอนที่ 7: ยานย้ายเข้ามาใน SecretRoom และปุ่มฟ้า "Enter the Pod!"

#### 📄 ไฟล์: `src/components/09_SecretRoom.jsx`

```jsx
{(podStatus === "inside" || podStatus === "entered") && (
  <div className="flex flex-col items-center gap-3">
    {/* กล่องยานที่วาร์ปเข้ามาในห้องลับ */}
    <div className="border-2 border-yellow-500 rounded-2xl bg-slate-900/90 p-4 flex flex-col items-center gap-2 shadow-lg">
      <p className="text-yellow-400 font-bold text-sm">
        The Escape Pod is here!
      </p>
      <div className="flex gap-2 sm:gap-4 items-center justify-center">
        {["pikachu", "bulbasaur", "charmander", "squirtle"].map((name) => (
          <PokemonApi
            key={name}
            defaultPokemon={name}
            hasBorder={false}
            imageSize="h-12 w-12"
          />
        ))}
      </div>
    </div>

    {/* ปุ่มฟ้า Enter the Pod! */}
    {podStatus === "inside" && (
      <button
        onClick={() => setPodStatus("entered")}
        className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
      >
        Enter the Pod!
      </button>
    )}
  </div>
)}
```

---

### 🟢 ขั้นตอนที่ 8: Koffing ขึ้นยาน และปุ่มเหลือง "Transport Outside!"

#### 📄 ไฟล์: `src/components/09_SecretRoom.jsx`

```jsx
{/* 1. เปลี่ยนหัวข้อการ์ด Koffing ด้านบน */}
<PokemonApi
  defaultPokemon="koffing"
  title={
    podStatus === "entered"
      ? "Entering the pod..."
      : "A prisoner is trapped here!"
  }
/>

{/* 2. แสดง Koffing เพิ่มเข้าไปในกล่องยานพร้อมป้ายติ๊กถูก */}
{podStatus === "entered" && (
  <div className="flex flex-col items-center border-t border-slate-700 pt-2 w-full mt-1">
    <PokemonApi
      defaultPokemon="koffing"
      hasBorder={false}
      imageSize="h-12 w-12"
    />
    <span className="text-xs bg-emerald-900/80 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500 mt-1">
      ✅ Koffing
    </span>
  </div>
)}

{/* 3. ปุ่มเหลือง Transport Outside! */}
{podStatus === "entered" && (
  <button
    onClick={() => setPodStatus("escaped")}
    className="bg-yellow-400 hover:bg-yellow-500 active:scale-95 text-slate-950 font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
  >
    Transport Outside!
  </button>
)}
```

---

### 🟢 ขั้นตอนที่ 9: หนีสำเร็จ & ฉลองด้านนอกปราสาท

#### 📄 1) ในห้องลับ (`src/components/09_SecretRoom.jsx`):

```jsx
{podStatus === "escaped" ? (
  <div className="flex flex-col items-center gap-1 my-4 text-center">
    <p className="text-green-400 font-bold text-xl">
      The prisoner has escaped!
    </p>
    <p className="text-slate-400 italic text-sm">
      The Secret Room is empty.
    </p>
  </div>
) : ( ... )}
```

#### 📄 2) ด้านนอกปราสาท (`src/App.jsx`):

```jsx
{podStatus === "escaped" && (
  <div className="border-4 border-emerald-500 rounded-3xl bg-slate-900 p-6 flex flex-col items-center gap-4 shadow-2xl">
    <p className="text-emerald-400 font-extrabold text-xl animate-pulse">
      🎉 Rescue Successful! Everyone is safe! 🎊
    </p>
    <div className="flex flex-wrap gap-4 sm:gap-6 items-center justify-center">
      {["pikachu", "bulbasaur", "charmander", "squirtle", "koffing"].map(
        (name) => (
          <PokemonApi
            key={name}
            defaultPokemon={name}
            hasBorder={false}
            imageSize="h-16 w-16"
          />
        ),
      )}
    </div>
  </div>
)}
```

#### 🔍 คำอธิบายโค้ด:
* ในห้อง SecretRoom จะไม่แสดง Koffing อีกต่อไป แต่แสดงข้อความว่าห้องว่างเปล่า
* ด้านบนนอกปราสาท จะแสดงโปเกมอนครบทั้ง 5 ตัว (รวม Koffing ที่ช่วยออกมาได้) พร้อมป้ายประกาศความสำเร็จสีเขียวสดใส

---

## 📦 5. คอมโพเนนต์หัวใจสำคัญ: `src/components/10_PokemonApi.jsx`

คอมโพเนนต์นี้ทำหน้าที่ยิง API ดึงรูปโปเกมอนจาก `pokeapi.co` ตามชื่อที่ส่งเข้ามา:

```jsx
import { useState, useEffect } from "react";

export default function PokemonApi({
  defaultPokemon = "pikachu",
  title = "",
  hasBorder = true,
  imageSize = "h-24 w-24",
}) {
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${defaultPokemon}`,
      );
      const data = await response.json();
      setPokemon(data);
    }

    fetchPokemon();
  }, [defaultPokemon]);

  return (
    <div
      className={`flex flex-col items-center gap-1 text-center ${
        hasBorder
          ? "border-4 border-rose-500 rounded-2xl bg-slate-900 p-6 shadow-lg max-w-xs"
          : "p-1 min-w-[70px]"
      }`}
    >
      {title && <p className="text-rose-400 font-bold text-lg mb-2">{title}</p>}
      {pokemon ? (
        <>
          <div className="flex aspect-square items-center justify-center">
            {/* ดึงรูปขยับ Animated GIF จาก PokeAPI */}
            <img
              alt={pokemon.name}
              src={
                pokemon.sprites.other?.showdown?.front_default ||
                pokemon.sprites.versions?.["generation-v"]?.["black-white"]
                  ?.animated?.front_default ||
                pokemon.sprites.front_default
              }
              className={`${imageSize} object-contain`}
            />
          </div>
          <p className="capitalize text-slate-300 text-sm font-medium">
            {pokemon.name}
          </p>
        </>
      ) : (
        <p className="text-slate-400 text-sm">Loading...</p>
      )}
    </div>
  );
}
```

---
*จัดทำเอกสารเพื่ออธิบายโค้ดจริงทุกบรรทัดอย่างละเอียด* 🎓✨
