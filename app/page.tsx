'use client';

import { useState } from 'react';
import { Button } from './components/button';
import { Card, CardContent, CardHeader } from './components/card';
import { User, Image as ImageIcon, Save, Plus, Minus, Trash } from 'lucide-react';

/* =========================
   1️⃣ PERFIL (MANTIDO)
========================= */

interface UserProfile {
  name: string;
  role: string;
  avatarUrl: string;
}

interface StockItem {
  id: number;
  name: string;
  quantity: number;
}

export default function PerfilPage() {

  /* =========================
     ESTADO DO PERFIL
  ========================= */

  const [profile, setProfile] = useState<UserProfile>({
    name: 'Seu Nome',
    role: 'Sua Profissão',
    avatarUrl: 'https://github.com/github.png'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setProfile((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Perfil salvo com sucesso (Simulação)!');
    console.log('Dados enviados:', profile);
  };

  /* =========================
     2️⃣ GERENCIADOR DE ESTOQUE
  ========================= */

  const [items, setItems] = useState<StockItem[]>([]);
  const [newItemName, setNewItemName] = useState('');

  const addItem = () => {
    if (!newItemName.trim()) return;

    const newItem: StockItem = {
      id: Date.now(),
      name: newItemName,
      quantity: 0
    };

    setItems((prev) => [...prev, newItem]);
    setNewItemName('');
  };

  const increaseQuantity = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="min-h-screen bg-gray-800 p-8 space-y-12">

      {/* =========================
          PERFIL (INALTERADO)
      ========================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

        <Card>
          <CardHeader title="Editor de Perfil" description="Altere as informações abaixo." />
          <CardContent>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">Nome Completo</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Cargo/Função</label>
                <input  
                  name="role"
                  value={profile.role}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">URL da Foto</label>
                <input
                  name="avatarUrl"
                  value={profile.avatarUrl}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md outline-none"
                />
              </div>

              <Button type="submit" className="w-full" icon={<Save size={18} />}>
                Salvar Perfil
              </Button>

            </form>
          </CardContent>
        </Card>

        <div className="flex flex-col items-center">
          <h2 className="text-white font-bold mb-4 uppercase tracking-widest text-sm">
            Preview do Crachá
          </h2>

          <div className="relative w-64 h-96 bg-black rounded-3xl shadow-2xl border-t-[12px] border-blue-600 overflow-hidden flex flex-col items-center p-6 text-center">

            <div className="w-32 h-32 rounded-full border-4 border-slate-100 overflow-hidden mb-4 bg-slate-200">
              <img
                src={profile.avatarUrl}
                alt="Avatar"
                className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150' }}
              />
            </div>

            <h3 className="text-xl font-bold text-white break-words w-full">
              {profile.name || 'Nome Vazio'}
            </h3>

            <p className="text-blue-600 font-medium mb-4">
              {profile.role || 'Cargo Vazio'}
            </p>

            <div className="mt-auto pt-4 border-t w-full flex justify-around text-white">
              <User size={20} />
              <ImageIcon size={20} />
            </div>

            <div className="absolute top-2 w-12 h-1.5 bg-slate-200 rounded-full" />
          </div>
        </div>
      </div>

      <Card>
        <CardHeader
          title="Gerenciador de Estoque"
          description="Adicione, altere quantidade ou remova itens."
        />
        <CardContent className="space-y-6">

          <div className="flex gap-2">
            <input
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="Nome do item"
              className="flex-1 p-2 border rounded-md"
            />
            <Button onClick={addItem} icon={<Plus size={16} />}>
              Adicionar
            </Button>
          </div>

          <div className="space-y-4">
            {items.length === 0 && (
              <p className="text-slate-400 text-sm">Nenhum item cadastrado.</p>
            )}

            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-slate-900 p-4 rounded-lg"
              >
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-slate-300">
                    Quantidade: {item.quantity}
                  </p>

                  {item.quantity < 3 && (
                    <p className="text-red-500 text-xs font-bold">
                      ⚠ Estoque Baixo
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => decreaseQuantity(item.id)}
                    icon={<Minus size={14} />}
                  >
                    -
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => increaseQuantity(item.id)}
                    icon={<Plus size={14} />}
                  >
                    +
                  </Button>

                  <Button
                    size="sm"
                    variant="danger"
                    disabled={item.quantity > 0} 
                    onClick={() => removeItem(item.id)}
                    icon={<Trash size={14} />}
                  >
                    Remover
                  </Button>

                </div>
              </div>
            ))}
          </div>

        </CardContent>
      </Card>

    </div>
  );
}