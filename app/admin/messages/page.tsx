'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { addCoachMessage, updateCoachMessage, deleteCoachMessage } from '@/app/admin/admin-actions'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Trash2, Edit2 } from 'lucide-react'
import { AddMessageDialog } from '@/components/admin/add-message-dialog'
import { EditMessageDialog } from '@/components/admin/edit-message-dialog'

interface CoachMessage {
  id: string
  title: string
  content: string
  created_at: string
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<CoachMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingMessage, setEditingMessage] = useState<CoachMessage | null>(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    const supabase = createClient()
    try {
      const { data, error } = await supabase
        .from('coach_messages')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setMessages(data || [])
    } catch (error) {
      console.error('[v0] Failed to fetch messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteMessage = async (messageId: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return

    try {
      const result = await deleteCoachMessage(messageId)
      if (result.success) {
        setMessages(messages.filter((m) => m.id !== messageId))
      } else {
        console.error('[v0] Failed to delete message:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to delete message:', error)
    }
  }

  const handleAddMessage = async (newMessage: { title: string; content: string }) => {
    try {
      const result = await addCoachMessage(newMessage)
      if (result.success && result.data) {
        setMessages([result.data, ...messages])
        setShowAddDialog(false)
      } else {
        console.error('[v0] Failed to add message:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to add message:', error)
    }
  }

  const handleEditMessage = async (messageId: string, updates: { title: string; content: string }) => {
    try {
      const result = await updateCoachMessage(messageId, updates)
      if (result.success) {
        setMessages(
          messages.map((m) =>
            m.id === messageId ? { ...m, ...updates } : m
          )
        )
        setEditingMessage(null)
      } else {
        console.error('[v0] Failed to update message:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to update message:', error)
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-muted-foreground">Loading messages...</div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Coach Messages</h1>
          <p className="text-muted-foreground mt-2">Send updates to your members</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="gap-2 bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          New Message
        </Button>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground">
            No messages yet. Create one to get started!
          </Card>
        ) : (
          messages.map((message) => (
            <Card key={message.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground">{message.title}</h3>
                  <p className="text-muted-foreground mt-2 line-clamp-3">{message.content}</p>
                  <p className="text-xs text-muted-foreground mt-3">
                    {new Date(message.created_at).toLocaleDateString()} at{' '}
                    {new Date(message.created_at).toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingMessage(message)}
                    className="gap-1"
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteMessage(message.id)}
                    className="gap-1"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Dialogs */}
      <AddMessageDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAdd={handleAddMessage}
      />
      {editingMessage && (
        <EditMessageDialog
          message={editingMessage}
          open={!!editingMessage}
          onOpenChange={(open) => !open && setEditingMessage(null)}
          onEdit={handleEditMessage}
        />
      )}
    </div>
  )
}
