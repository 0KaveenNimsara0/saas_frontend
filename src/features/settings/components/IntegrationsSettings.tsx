import { Button } from "@/components/ui/Button"
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { TabsContent } from "@/components/ui/Tabs"
import {
Copy,
Key
} from "lucide-react"


export function IntegrationsSettings() {

  return (<TabsContent value="integrations" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Integrations</CardTitle>
              <CardDescription>Connect with external developer workflows and webhooks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "GitHub Enterprise", desc: "Automate edge previews for pull requests", status: "Connected" },
                { name: "Slack Notifications", desc: "Real-time deployment alerts in #ops-feed", status: "Connected" },
                { name: "Discord Webhook", desc: "Push user growth milestones to community channel", status: "Available" },
                { name: "Stripe Billing", desc: "Usage-based telemetry subscription processing", status: "Connected" },
              ].map((integ, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <span className="text-xs font-semibold text-foreground">{integ.name}</span>
                    <p className="text-[11px] text-muted-foreground">{integ.desc}</p>
                  </div>
                  <Button variant={integ.status === "Connected" ? "outline" : "primary"} size="sm" className="text-xs">
                    {integ.status === "Connected" ? "Configured" : "Connect"}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workspace API Keys</CardTitle>
              <CardDescription>Secret tokens used for programmatic API access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-2">
                  <Key className="h-4 w-4 text-primary" />
                  <div>
                    <span className="text-xs font-mono font-medium">nex_live_994821a8...3b9</span>
                    <p className="text-[10px] text-muted-foreground">Created Aug 2026 • Full Admin Permissions</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="text-xs gap-1">
                    <Copy className="h-3 w-3" /> Copy
                  </Button>
                  <Button variant="destructive" size="sm" className="text-xs">
                    Revoke
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>)
}
