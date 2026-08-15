// "use client";

// import { useState, useRef, useEffect } from "react";
// import Image from "next/image";
// import icon from "@/public/bot-svgrepo-com (3).svg";

// export default function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState<{ type: "text" | "bot"; content: string }[]>([
//     {
//       type: "bot",
//       content:
//         "Rapidly build stunning Web Apps with Frest 🚀 Developer friendly, Highly customizable & carefully crafted HTML Admin Dashboard Template.",
//     },
//   ]);
//   const [input, setInput] = useState("");
//   const [isRecording, setIsRecording] = useState(false);
//   const recognitionRef = useRef<SpeechRecognition | null>(null);
//   const messagesEndRef = useRef<HTMLDivElement>(null);

//   // ⬇️ Scroll تلقائي عند إضافة رسالة جديدة
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // ✉️ إرسال الرسالة المكتوبة
//   const sendMessage = () => {
//     if (!input.trim()) return;
//     setMessages((prev) => [...prev, { type: "text", content: input }]);
//     setInput("");
//   };

//   // 🎙️ تشغيل أو إيقاف التسجيل
//   const toggleRecording = () => {
//     if (isRecording) {
//       recognitionRef.current?.stop();
//       setIsRecording(false);
//     } else {
//       const SpeechRecognition =
//         window.SpeechRecognition || window.webkitSpeechRecognition;
//       if (!SpeechRecognition) {
//         alert("Speech Recognition not supported in this browser 😔");
//         return;
//       }

//       const recognition = new SpeechRecognition();
//       recognition.lang = "ar-EG"; // عربي
//       recognition.interimResults = false;
//       recognition.continuous = false;

//       recognition.onresult = (event) => {
//         const transcript = event.results[0][0].transcript;
//         // ⬇️ بدلاً من إضافته مباشرة، نحطه في input علشان تقدري تعدليه
//         setInput(transcript);
//       };

//       recognition.onerror = (err) => {
//         console.error("Speech recognition error:", err);
//         alert("حدث خطأ أثناء التسجيل الصوتي 😔");
//       };

//       recognition.onend = () => {
//         setIsRecording(false);
//       };

//       recognitionRef.current = recognition;
//       recognition.start();
//       setIsRecording(true);
//     }
//   };

//   return (
//     <>
//       {/* الزر الثابت */}
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#11A4D4] flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-200 z-50"
//         aria-label="Chatbot"
//       >
//         <Image src={icon} alt="Chatbot Icon" width={28} height={28} />
//       </button>

//       {/* نافذة الشات */}
//       {isOpen && (
//         <div className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col z-40">
//           {/* الهيدر */}
//           <div className="bg-[#11A4D4] text-white p-4 flex items-center justify-between">
//             <div>
//               <h2 className="text-lg font-semibold">Main Title</h2>
//               <span className="text-xs text-green-200">● Online</span>
//             </div>
//             <button
//               onClick={() => setIsOpen(false)}
//               className="text-white text-xl leading-none"
//             >
//               ×
//             </button>
//           </div>

//           {/* الرسائل */}
//           <div className="flex-1 p-3 space-y-3 bg-[#f5f8fb] overflow-y-auto max-h-[300px]">
//             {messages.map((msg, i) => (
//               <div
//                 key={i}
//                 className={`flex ${
//                   msg.type === "bot" ? "justify-start" : "justify-end"
//                 }`}
//               >
//                 <div
//                   className={`${
//                     msg.type === "bot"
//                       ? "bg-[#11A4D4] text-white rounded-bl-none"
//                       : "bg-white border rounded-br-none shadow"
//                   } p-3 rounded-2xl text-sm max-w-[80%]`}
//                 >
//                   {msg.content}
//                 </div>
//               </div>
//             ))}
//             <div ref={messagesEndRef} />
//           </div>

//           {/* إدخال الرسالة */}
//           <div className="border-t p-2 bg-white flex items-center gap-2">
//             <input
//               type="text"
//               placeholder="Type your message here..."
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//               className="flex-1 text-sm border rounded-full px-3 py-2 focus:outline-none"
//             />

//             {/* زر التسجيل الصوتي */}
//             <button
//               onClick={toggleRecording}
//               className={`p-2 rounded-full transition ${
//                 isRecording ? "bg-red-500 text-white" : "bg-gray-200"
//               }`}
//               title={isRecording ? "Stop recording" : "Start recording"}
//             >
//               {isRecording ? "⏺️" : "🎙️"}
//             </button>

//             {/* زر الإرسال */}
//             <button
//               onClick={sendMessage}
//               className="bg-[#11A4D4] text-white p-2 rounded-full hover:opacity-90 transition"
//             >
//               ➤
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
