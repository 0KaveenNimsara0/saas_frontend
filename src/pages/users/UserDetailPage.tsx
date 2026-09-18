import React from "react"
import { useParams, Link } from "react-router-dom"
import {
  ArrowLeft,
  Mail,
  Shield,
  Clock,
  Calendar,
  Key,
  FolderKanban,
  CheckCircle2,
  AlertTriangle
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Badge } from "../../components/ui/Badge"
import { Avatar } from "../../components/ui/Avatar"
import { Switch } from "../../components/ui/Switch"
import { mockUsers } from "../../data/mockData"

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const user = mockUsers.find((u) => u.id === id) || mockUsers[0]
  const [canDeploy, setCanDeploy] = React.useState(true)
  const [canManageKeys, setCanManageKeys] = React.useState(false)

  return (
    <div className="space-y-6">
      <Link to="/users" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Team Directory
      </Link>

      {/* User Header Profile Card */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar src={user.avatar} fallback={user.name} size="xl" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
                <Badge variant={user.role === "Owner" ? "purple" : "default"}>{user.role}</Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{user.email}</p>
              <p className="text-xs text-muted-foreground mt-2 max-w-lg">{user.bio || "No profile bio provided."}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Edit Profile
            </Button>
            <Button variant="destructive" size="sm">
              Suspend Account
            </Button>
          </div>
        </div>
      </Card>

      {/* Permissions and Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Role Permissions & Scope</CardTitle>
            <CardDescription>Granular access control policies for this user</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <div>
                <span className="text-xs font-semibold text-foreground">Production Deployment Privileges</span>
                <p className="text-[11px] text-muted-foreground">Allows pushing release manifests directly to edge</p>
              </div>
              <Switch checked={canDeploy} onCheckedChange={setCanDeploy} />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border">
              <div>
                <span className="text-xs font-semibold text-foreground">API Key Rotation & Secrets Management</span>
                <p className="text-[11px] text-muted-foreground">Can view and revoke workspace API tokens</p>
              </div>
              <Switch checked={canManageKeys} onCheckedChange={setCanManageKeys} />
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <span className="text-xs font-semibold text-foreground">Two-Factor Authentication Requirement</span>
                <p className="text-[11px] text-muted-foreground">Mandated by organization security policy</p>
              </div>
              <Badge variant="success" className="text-[10px]">Enforced</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Audit Trail</CardTitle>
            <CardDescription>Session history and authentication events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5" />
              <div>
                <span className="font-semibold text-foreground">SSH Key verification confirmed</span>
                <p className="text-muted-foreground text-[11px]">Key fingerprint `SHA256:7mK2...`</p>
                <span className="text-[10px] text-muted-foreground">Today at 10:24 AM</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <span className="font-semibold text-foreground">Logged in via SSO (Google Workspace)</span>
                <p className="text-muted-foreground text-[11px]">IP: 198.51.100.44 (San Francisco, CA)</p>
                <span className="text-[10px] text-muted-foreground">Yesterday at 9:15 AM</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
