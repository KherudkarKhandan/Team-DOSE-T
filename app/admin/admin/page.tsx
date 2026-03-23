'use client'

import { useEffect, useState } from 'react'
import { getAdminEmails, addAdminEmail, removeAdminEmail } from '../admin-actions'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Trash2, Plus } from 'lucide-react'

interface AdminEmail {
  id: string
  email: string
  created_at: string
  created_by?: string
}

export default function AdminManagementPage() {
  const [admins, setAdmins] = useState<AdminEmail[]>([])
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [newEmail, setNewEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    loadAdmins()
  }, [])

  const loadAdmins = async () => {
    setLoading(true)
    const result = await getAdminEmails()
    if (result.success) {
      setAdmins(result.data)
    } else {
      setError(result.error)
    }
    setLoading(false)
  }

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newEmail.trim()) {
      setError('Please enter an email address')
      return
    }

    setAdding(true)
    setError('')
    setSuccess('')

    const result = await addAdminEmail(newEmail.trim())
    if (result.success) {
      setSuccess('Admin added successfully')
      setNewEmail('')
      setIsOpen(false)
      loadAdmins()
    } else {
      setError(result.error)
    }
    setAdding(false)
  }

  const handleRemoveAdmin = async (id: string) => {
    if (!confirm('Are you sure you want to remove this admin?')) return

    setDeleting(id)
    setError('')
    setSuccess('')

    const result = await removeAdminEmail(id)
    if (result.success) {
      setSuccess('Admin removed successfully')
      loadAdmins()
    } else {
      setError(result.error)
    }
    setDeleting(null)
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Management</h1>
          <p className="text-muted-foreground mt-1">Manage authorized admin accounts</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="h-4 w-4" />
              Add Admin
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Admin</DialogTitle>
              <DialogDescription>
                Enter the email address to grant admin access
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddAdmin} className="space-y-4">
              <Input
                type="email"
                placeholder="admin@example.com"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                disabled={adding}
              />
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button
                type="submit"
                disabled={adding}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {adding ? (
                  <>
                    <Spinner className="h-4 w-4 mr-2" />
                    Adding...
                  </>
                ) : (
                  'Add Admin'
                )}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {success && (
        <Card className="p-4 bg-green-50 border-green-200">
          <p className="text-sm text-green-800">{success}</p>
        </Card>
      )}

      {error && (
        <Card className="p-4 bg-destructive/10 border-destructive">
          <p className="text-sm text-destructive">{error}</p>
        </Card>
      )}

      {loading ? (
        <Card className="p-8 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <Spinner className="h-5 w-5" />
            <span className="text-muted-foreground">Loading admins...</span>
          </div>
        </Card>
      ) : admins.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No admins found</p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {admins.map((admin) => (
            <Card key={admin.id} className="p-4 flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-foreground">{admin.email}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Added {new Date(admin.created_at).toLocaleDateString()}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveAdmin(admin.id)}
                disabled={deleting === admin.id}
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                {deleting === admin.id ? (
                  <Spinner className="h-4 w-4" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
