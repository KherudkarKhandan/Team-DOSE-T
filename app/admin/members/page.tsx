'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Trash2, Edit2, Search } from 'lucide-react'
import { AddMemberDialog } from '@/components/admin/add-member-dialog'
import { EditMemberDialog } from '@/components/admin/edit-member-dialog'
import { addMember, updateMember, deleteMember, getMembers } from '../members-actions'

interface Member {
  id: string
  name: string
  email: string
  created_at: string
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([])
  const [searchEmail, setSearchEmail] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchMembers()
  }, [])

  useEffect(() => {
    // Filter members by email
    if (searchEmail.trim()) {
      setFilteredMembers(
        members.filter((m) => m.email.toLowerCase().includes(searchEmail.toLowerCase()))
      )
    } else {
      setFilteredMembers(members)
    }
  }, [searchEmail, members])

  const fetchMembers = async () => {
    try {
      setLoading(true)
      const result = await getMembers()
      if (result.success) {
        setMembers(result.data)
      } else {
        setError(result.error || 'Failed to fetch members')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteMember = async (memberId: string) => {
    if (!confirm('Are you sure you want to delete this member?')) return

    try {
      const result = await deleteMember(memberId)
      if (result.success) {
        setMembers(members.filter((m) => m.id !== memberId))
        setError(null)
      } else {
        setError(result.error || 'Failed to delete member')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    }
  }

  const handleAddMember = async (newMember: { name: string; email: string }) => {
    try {
      setError(null)
      const result = await addMember(newMember)
      
      if (result.success && result.data) {
        setMembers([result.data, ...members])
        setShowAddDialog(false)
      } else {
        setError(result.error || 'Failed to add member')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    }
  }

  const handleEditMember = async (memberId: string, updates: { name: string; email: string }) => {
    try {
      setError(null)
      const result = await updateMember(memberId, updates)

      if (result.success) {
        setMembers(
          members.map((m) =>
            m.id === memberId ? { ...m, ...updates } : m
          )
        )
        setEditingMember(null)
      } else {
        setError(result.error || 'Failed to update member')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-muted-foreground">Loading members...</div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Member Management</h1>
          <p className="text-muted-foreground mt-2">Manage Team Dose-T members</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="gap-2 bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Add Member
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <Card className="p-4 bg-destructive/10 border-destructive text-destructive">
          {error}
        </Card>
      )}

      {/* Search Bar */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search by email..."
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            className="border-0"
          />
        </div>
      </Card>

      {/* Members Table */}
      <Card className="p-6 overflow-x-auto">
        {filteredMembers.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            {searchEmail ? 'No members found matching your search.' : 'No members yet.'}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Name</th>
                <th className="text-left py-3 px-4 font-semibold">Email</th>
                <th className="text-left py-3 px-4 font-semibold">Joined</th>
                <th className="text-right py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4 font-medium">{member.name}</td>
                  <td className="py-3 px-4">{member.email}</td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(member.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingMember(member)}
                      className="gap-1"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteMember(member.id)}
                      className="gap-1"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {/* Dialogs */}
      <AddMemberDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAdd={handleAddMember}
      />
      {editingMember && (
        <EditMemberDialog
          member={editingMember}
          open={!!editingMember}
          onOpenChange={(open) => !open && setEditingMember(null)}
          onEdit={handleEditMember}
        />
      )}
    </div>
  )
}
