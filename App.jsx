import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { User, Brain, MessageCircle, TrendingUp } from "lucide-react";
import Card from "./components/ui/Card";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";

const emotionData = [
  { week: "M1", emotion: 40 },
  { week: "M2", emotion: 55 },
  { week: "M3", emotion: 70 },
  { week: "M4", emotion: 85 }
];

export default function App() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = () => {
    if (!input) return;
    setReply("“Aku mengerti kamu merasa seperti itu. Coba luangkan waktu untuk istirahat dan refleksi. Kamu tidak sendiri.”");
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="md:col-span-2 lg:col-span-3 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-indigo-700">Gemini BK Assistant</h1>
        <Button>+ Tambah Sesi Konseling</Button>
      </div>

      <Card>
        <div className="flex items-center gap-2 text-indigo-700"><User /><h3 className="font-semibold">Profil Siswa</h3></div>
        <p><strong>Nama:</strong> Rania Putri</p>
        <p><strong>Kelas:</strong> XI IPS 1</p>
        <p><strong>Potensi Dominan:</strong> Empati, Kepemimpinan</p>
      </Card>

      <Card className="lg:col-span-2">
        <div className="flex items-center gap-2 text-indigo-700"><TrendingUp /><h3 className="font-semibold">Emotional Growth Index</h3></div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={emotionData}>
            <XAxis dataKey="week" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="emotion" stroke="#4f46e5" strokeWidth={3} dot />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <div className="flex items-center gap-2 text-indigo-700"><Brain /><h3 className="font-semibold">Rekomendasi AI</h3></div>
        <ul className="list-disc ml-6 mt-2">
          <li>Jurnal refleksi 10 menit setiap malam.</li>
          <li>Bergabung OSIS untuk kepemimpinan.</li>
          <li>Praktik pernapasan 4-7-8 untuk kendali stres.</li>
        </ul>
      </Card>

      <Card className="lg:col-span-2">
        <div className="flex items-center gap-2 text-indigo-700"><MessageCircle /><h3 className="font-semibold">Gemini Reflective Chat</h3></div>
        <p className="text-sm text-gray-600 mb-2">Tulis perasaanmu hari ini 👇</p>
        <Input placeholder="Contoh: Aku merasa stres karena nilai ujian menurun..." value={input} onChange={(e)=>setInput(e.target.value)} />
        <Button onClick={handleSend} className="w-full mt-2">Kirim ke Gemini</Button>
        {reply && (
          <div className="mt-4 p-3 bg-indigo-50 rounded-lg text-sm text-gray-700">
            <strong>Gemini:</strong> {reply}
          </div>
        )}
      </Card>
    </div>
  );
}