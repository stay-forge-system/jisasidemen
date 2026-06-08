'use client'

import { useState } from 'react'

const TAGS = [
  { value: 'spicy', label: '🌶️ Pedas' },
  { value: 'nuts', label: '🥜 Kacang' },
  { value: 'lactose', label: '🥛 Laktosa' },
  { value: 'gluten', label: '🌾 Gluten' },
  { value: 'eggs', label: '🥚 Telur' },
  { value: 'pork', label: '🐷 Babi' },
  { value: 'seafood', label: '🐟 Seafood' },
  { value: 'vegetarian', label: '🌿 Vegetarian' },
]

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

type Props = {
  menu: Menu | null
  onSuccess: (menu: Menu) => void
  onCancel: () => void
}

export default function MenuForm({ menu, onSuccess, onCancel }: Props) {
  const [form, setForm] = useState({
    name: menu?.name || '',
    description: menu?.description || '',
    price: menu?.price?.toString() || '',
    image_url: menu?.image_url || '',
    category: menu?.category || 'food',
    tags: menu?.tags || [],
    is_free: menu?.is_free || false,
    is_active: menu?.is_active ?? true,
  })
  const [uploading, setUploading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState(menu?.image_url || '')

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    })
    const data = await res.json()
    setForm({ ...form, image_url: data.url })
    setPreview(data.url)
    setUploading(false)
  }

  function toggleTag(tag: string) {
    setForm({
      ...form,
      tags: form.tags.includes(tag)
        ? form.tags.filter((t) => t !== tag)
        : [...form.tags, tag],
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const url = menu ? `/api/menu/${menu.id}` : '/api/menu'
    const method = menu ? 'PUT' : 'POST'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()
    setLoading(false)
    onSuccess(data)
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-xl border border-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-lg font-semibold text-white mb-6">
          {menu ? 'Edit Menu' : 'Tambah Menu Baru'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nama */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Nama Menu</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-white/30"
            />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Deskripsi</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-white/30"
            />
          </div>

          {/* Harga & Kategori */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Harga (Rp)</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Kategori</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-white/30"
              >
                <option value="food">Food</option>
                <option value="beverage">Beverage</option>
                <option value="additional">Additional</option>
              </select>
            </div>
          </div>

          {/* Upload Gambar */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Gambar Menu</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none"
            />
            {uploading && (
              <p className="text-xs text-gray-400 mt-1">Mengupload gambar...</p>
            )}
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-2 h-32 w-full object-cover rounded-lg"
              />
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Allergen / Label
            </label>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <button
                  key={tag.value}
                  type="button"
                  onClick={() => toggleTag(tag.value)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                    form.tags.includes(tag.value)
                      ? 'bg-white text-black'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Toggle */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_free}
                onChange={(e) => setForm({ ...form, is_free: e.target.checked })}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-300">Menu Gratis</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-300">Aktif</span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-white/10 text-white py-2.5 rounded-lg text-sm hover:bg-white/20 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading || uploading}
              className="flex-1 bg-white text-black py-2.5 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              {loading ? 'Menyimpan...' : menu ? 'Update Menu' : 'Tambah Menu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}