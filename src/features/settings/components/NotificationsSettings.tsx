import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { Switch } from "@/components/ui/Switch"
import { TabsContent } from "@/components/ui/Tabs"
import { useState } from "react"


export function NotificationsSettings() {
  const [emailSecurity, setEmailSecurity] = useState(true)
  const [emailBilling, setEmailBilling] = useState(true)
  const [pushDeploy, setPushDeploy] = useState(false)
  return (<TabsContent value="notifications" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control delivery channels for alerts and events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <div>
                  <span className="text-xs font-semibold text-foreground">Security Vulnerability Disclosures</span>
                  <p className="text-[11px] text-muted-foreground">Immediate alerts regarding unauthorized tokens or suspicious IP logins</p>
                </div>
                <Switch checked={emailSecurity} onCheckedChange={setEmailSecurity} />
              </div>

              <div className="flex items-center justify-between py-2 border-b border-border">
                <div>
                  <span className="text-xs font-semibold text-foreground">Monthly Billing Statements</span>
                  <p className="text-[11px] text-muted-foreground">PDF receipt dispatch at the end of each monthly billing cycle</p>
                </div>
                <Switch checked={emailBilling} onCheckedChange={setEmailBilling} />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="text-xs font-semibold text-foreground">Edge Deployment Signals</span>
                  <p className="text-[11px] text-muted-foreground">Push notifications upon successful git push pipeline builds</p>
                </div>
                <Switch checked={pushDeploy} onCheckedChange={setPushDeploy} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>)
}
