import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { TabsContent } from "@/components/ui/Tabs"
import {
CreditCard
} from "lucide-react"


export function BillingSettings() {

  return (<TabsContent value="billing" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Subscription Plan</CardTitle>
              <CardDescription>Manage your tier and add seats</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-primary/40 bg-primary/5">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-base text-foreground">Professional Tier (Annual)</h4>
                    <Badge variant="default" className="text-[10px]">Active</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">$24 / seat / month (Billed annually)</p>
                  <p className="text-[11px] text-muted-foreground mt-1">Next invoice: September 18, 2027</p>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">Change Plan</Button>
                  <Button size="sm">Manage Seats</Button>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-xs font-semibold text-foreground">Payment Method on File</span>
                <div className="mt-2 flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <div>
                      <span className="text-xs font-medium text-foreground">Mastercard ending in 4022</span>
                      <p className="text-[10px] text-muted-foreground">Expires 08/2029</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">Update</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>)
}
