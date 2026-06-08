'use client'

import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'

type Menu = {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
  tags: string[]
  is_free: boolean
  is_active: boolean
}

const TAG_LABELS: Record<string, string> = {
  spicy: '🌶️',
  nuts: '🥜',
  lactose: '🥛',
  gluten: '🌾',
  eggs: '🥚',
  pork: '🐷',
  seafood: '🐟',
  vegetarian: '🌿',
}

type Props = {
  menus: Menu[]
  onEdit: (menu: Menu) => void
  onDelete: (id: string) => void
}

export default function MenuTable({ menus, onEdit, onDelete }: Props) {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function handleDelete(id: string) {
    if (!confirm('Yakin ingin menghapus menu ini?')) return

    setDeletingId(id)
    await fetch(`/api/menu/${id}`, { method: 'DELETE' })
    onDelete(id)
    setDeletingId(null)
  }

  async function handleToggleActive(menu: Menu) {
    const res = await fetch(`/api/menu/${menu.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...menu, is_active: !menu.is_active }),
    })
    const updated = await res.json()
    onEdit(updated)
  }

  if (menus.length === 0) {
    return (
      <div className="bg-[#161616] rounded-xl border border-white/10 p-12 text-center">
        <p className="text-gray-400">Belum ada menu. Tambah menu pertama!</p>
      </div>
    )
  }

  return (
    <div className="bg-[#161616] rounded-xl border border-white/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-400">
              <th className="text-left px-6 py-4">Menu</th>
              <th className="text-left px-6 py-4">Kategori</th>
              <th className="text-left px-6 py-4">Harga</th>
              <th className="text-left px-6 py-4">Tags</th>
              <th className="text-left px-6 py-4">Status</th>
              <th className="text-left px-6 py-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {menus.map((menu) => (
              <tr
                key={menu.id}
                className="border-b border-white/5 hover:bg-white/5"
              >
                {/* Menu Info */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={menu.image_url}
                      alt={menu.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-white font-medium">{menu.name}</p>
                      <p className="text-gray-400 text-xs line-clamp-1 max-w-sm">
                        {menu.description}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Kategori */}
                <td className="px-6 py-4">
                  <span className="capitalize text-gray-300">{menu.category}</span>
                </td>

                {/* Harga */}
                <td className="px-6 py-4">
                  <div>
                    <p className="text-white">
                      Rp {menu.price.toLocaleString('id-ID')}
                    </p>
                    {menu.is_free && (
                      <span className="text-xs text-green-400">+ Free</span>
                    )}
                  </div>
                </td>

                {/* Tags */}
                <td className="px-6 py-4">
                  <div className="flex gap-1">
                    {menu.tags.map((tag) => (
                      <span key={tag} title={tag} className="text-lg">
                        {TAG_LABELS[tag] || tag}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleToggleActive(menu)}
                    className={`px-6 py-2 rounded-full text-xs font-medium transition-colors ${
                      menu.is_active
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {menu.is_active ? 'Aktif' : 'Nonaktif'}
                  </button>
                </td>

                {/* Aksi */}
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(menu)}
                      className="flex items-center gap-2 px-3 py-2 bg-yellow-400/20 text-yellow-500 rounded-lg text-xs hover:bg-yellow-400/30 transition-colors"
                    >
                      <Pencil size={14}  />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(menu.id)}
                      disabled={deletingId === menu.id}
                      className="flex items-center gap-2 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg text-xs hover:bg-red-500/30 transition-colors disabled:opacity-50"
                    >
                      <Trash2 size={14}  />
                      {deletingId === menu.id ? '...' : 'Hapus'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}