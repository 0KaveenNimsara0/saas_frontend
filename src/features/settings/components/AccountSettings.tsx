import { Button } from "@/components/ui/Button"
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { TabsContent } from "@/components/ui/Tabs"
import {
Trash2
} from "lucide-react"


export function AccountSettings() {
  return (<TabsContent value="account" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Regional & Time Preferences</CardTitle>
              <CardDescription>Configure language locale and time display</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Primary Timezone</label>
                <select className="w-full rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground focus-visible:ring-2">
                  <option>UTC-08:00 (Pacific Time - US & Canada)</option>
                  <option>UTC+00:00 (London, Dublin, Lisbon)</option>
                  <option>UTC+01:00 (Frankfurt, Paris, Berlin)</option>
                  <option>UTC+05:30 (India Standard Time)</option>
                  <option>UTC+09:00 (Tokyo, Seoul)</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive/30">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible account and workspace termination</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Once you delete your workspace, all project repositories, database tables, and API keys will be immediately purged.
              </p>
              <div className="mt-4">
                <Button variant="destructive" size="sm" className="gap-1.5">
                  <Trash2 className="h-3.5 w-3.5" /> Delete Workspace
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>)
}
