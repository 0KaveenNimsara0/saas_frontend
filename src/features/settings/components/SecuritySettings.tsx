import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { Switch } from "@/components/ui/Switch"
import { TabsContent } from "@/components/ui/Tabs"
import {
Laptop,
Smartphone
} from "lucide-react"
import { useState } from "react"


export function SecuritySettings() {
  const [is2FAEnabled, setIs2FAEnabled] = useState(true)
  return (<TabsContent value="security" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication (2FA)</CardTitle>
              <CardDescription>Add an additional cryptographic verification layer via TOTP authenticator apps.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="text-xs font-semibold text-foreground">Authenticator App (TOTP)</span>
                  <p className="text-[11px] text-muted-foreground">Google Authenticator, 1Password, or YubiKey</p>
                </div>
                <Switch checked={is2FAEnabled} onCheckedChange={setIs2FAEnabled} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Browser Sessions</CardTitle>
              <CardDescription>Devices authenticated within the last 30 days</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Laptop className="h-5 w-5 text-primary" />
                  <div>
                    <span className="text-xs font-semibold text-foreground">macOS Chrome (Current Session)</span>
                    <p className="text-[10px] text-muted-foreground">198.51.100.44 • San Francisco, United States</p>
                  </div>
                </div>
                <Badge variant="success" className="text-[10px]">Active Now</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Smartphone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <span className="text-xs font-semibold text-foreground">iOS Safari Mobile App</span>
                    <p className="text-[10px] text-muted-foreground">172.56.21.90 • New York, United States</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-xs text-destructive">Revoke</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>)
}
