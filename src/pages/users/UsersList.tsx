import React, { useState } from "react"
import { Link } from "react-router-dom"
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Shield,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Mail,
  ExternalLink
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { Badge } from "../../components/ui/Badge"
import { Avatar } from "../../components/ui/Avatar"
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "../../components/ui/Table"
import { DropdownMenu } from "../../components/ui/DropdownMenu"
import { Modal } from "../../components/ui/Modal"
import { mockUsers } from "../../data/mockData"
import type { User } from "../../types"
import { useToast } from "../../components/ui/Toast"

export function UsersList() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("All")
  const [isInviteOpen, setIsInviteOpen] = useState(false)
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState<User["role"]>("Member")
  const { toast } = useToast()

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === "All" || u.role === roleFilter
    return matchesSearch && matchesRole
  })

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inviteEmail.trim()) return

    const newUser: User = {
      id: `usr_${Date.now().toString().slice(-4)}`,
      name: inviteEmail.split("@")[0].replace(".", " "),
      email: inviteEmail,
      avatar: "",
      role: inviteRole,
      status: "Invited",
      lastActive: "Pending confirmation",
      department: "Engineering",
      twoFactorEnabled: false,
    }

    setUsers([...users, newUser])
    setIsInviteOpen(false)
    setInviteEmail("")
    toast({
      title: "Invitation Dispatched",
      description: `Sent seat invitation email to ${inviteEmail}`,
      variant: "success",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">User Management</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Control role-based privileges, security compliance, and seat allocations.
          </p>
        </div>

        <Button size="sm" onClick={() => setIsInviteOpen(true)} className="gap-1.5">
          <UserPlus className="h-4 w-4" />
          Invite Team Member
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search by name or email..."
            leftIcon={<Search className="h-4 w-4" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          {["All", "Owner", "Admin", "Member", "Viewer"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                roleFilter === r
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User / Teammate</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>2FA</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <Link to={`/users/${u.id}`} className="flex items-center gap-3 group">
                      <Avatar src={u.avatar} fallback={u.name} size="sm" />
                      <div className="flex flex-col">
                        <span className="font-semibold text-xs text-foreground group-hover:text-primary transition-colors">
                          {u.name}
                        </span>
                        <span className="text-[11px] text-muted-foreground">{u.email}</span>
                      </div>
                    </Link>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        u.role === "Owner"
                          ? "purple"
                          : u.role === "Admin"
                          ? "default"
                          : "secondary"
                      }
                      className="text-[10px]"
                    >
                      {u.role}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-xs text-muted-foreground">
                    {u.department || "Engineering"}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        u.status === "Active"
                          ? "success"
                          : u.status === "Invited"
                          ? "warning"
                          : "destructive"
                      }
                      className="text-[10px]"
                    >
                      {u.status}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {u.twoFactorEnabled ? (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-500 font-medium">
                        <CheckCircle2 className="h-3 w-3" /> Enabled
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-amber-500 font-medium">
                        <AlertCircle className="h-3 w-3" /> Missing
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="text-xs text-muted-foreground">{u.lastActive}</TableCell>

                  <TableCell className="text-right">
                    <DropdownMenu
                      trigger={
                        <button type="button" className="p-1 rounded text-muted-foreground hover:bg-muted hover:text-foreground">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      }
                      items={[
                        { label: "View Profile", onClick: () => {} },
                        { label: "Change Role", onClick: () => {} },
                        { label: "Resend Invite", onClick: () => {} },
                        { label: "", divider: true },
                        { label: "Revoke Access", destructive: true, onClick: () => {} },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Invite Modal */}
      <Modal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        title="Invite New Colleague"
        description="Provision access to your team's workspace and developer environments."
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Email Address</label>
            <Input
              type="email"
              required
              placeholder="developer@company.io"
              leftIcon={<Mail className="h-4 w-4" />}
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">Privilege Role</label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as any)}
              className="w-full rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Admin">Admin (Full deployment & settings access)</option>
              <option value="Member">Member (Read & write permissions on assigned projects)</option>
              <option value="Viewer">Viewer (Read-only observation access)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Send Invite
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
