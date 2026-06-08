'use client'

import { useState } from 'react'
import MenuForm from './menu-form'
import MenuTable from './menu-table'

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
  menus: Menu[]
}

export default function MenuClient({ menus: initialMenus }: Props) {
  const [menus, setMenus] = useState(initialMenus)
  const [showForm, setShowForm] = useState(false)
  const [editMenu, setEditMenu] = useState<Menu | null>(null)

  function handleSuccess(menu: Menu, isEdit: boolean) {
    if (isEdit) {
      setMenus(menus.map((m) => (m.id === menu.id ? menu : m)))
    } else {
      setMenus([menu, ...menus])
    }
    setShowForm(false)
    setEditMenu(null)
  }

  function handleDelete(id: string) {
    setMenus(menus.filter((m) => m.id !== id))
  }

  function handleEdit(menu: Menu) {
    setEditMenu(menu)
    setShowForm(true)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Menu</h1>
          <p className="text-gray-400 text-sm mt-1">
            Kelola menu breakfast hotel
          </p>
        </div>
        <button
          onClick={() => {
            setEditMenu(null)
            setShowForm(true)
          }}
          className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          + Tambah Menu
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <MenuForm
          menu={editMenu}
          onSuccess={(menu) => handleSuccess(menu, !!editMenu)}
          onCancel={() => {
            setShowForm(false)
            setEditMenu(null)
          }}
        />
      )}

      {/* Table */}
      <MenuTable
        menus={menus}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}