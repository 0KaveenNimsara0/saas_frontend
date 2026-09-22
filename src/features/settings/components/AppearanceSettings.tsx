import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { TabsContent } from "@/components/ui/Tabs"
import { useTheme } from "@/features/theme/ThemeContext"
import type { AccentColor,ThemeMode } from "@/features/theme/types"


export function AppearanceSettings() {
  const { theme, setTheme, accent, setAccent } = useTheme()
  return (<TabsContent value="appearance" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Color Mode & Theme</CardTitle>
              <CardDescription>Select your preferred brightness scheme</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { mode: "light" as ThemeMode, label: "Light" },
                  { mode: "dark" as ThemeMode, label: "Dark" },
                  { mode: "system" as ThemeMode, label: "System Default" },
                ].map((item) => (
                  <button
                    key={item.mode}
                    type="button"
                    onClick={() => setTheme(item.mode)}
                    className={`p-3 rounded-xl border text-xs font-medium text-center transition-all ${
                      theme === item.mode
                        ? "border-primary bg-primary/10 text-primary font-bold shadow-xs"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-3">Accent Brand Token</label>
                <div className="flex items-center gap-3">
                  {[
                    { key: "blue" as AccentColor, bg: "bg-blue-600", label: "Blue" },
                    { key: "purple" as AccentColor, bg: "bg-purple-600", label: "Purple" },
                    { key: "emerald" as AccentColor, bg: "bg-emerald-600", label: "Emerald" },
                    { key: "violet" as AccentColor, bg: "bg-indigo-600", label: "Violet" },
                  ].map((acc) => (
                    <button
                      key={acc.key}
                      type="button"
                      onClick={() => setAccent(acc.key)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-colors ${
                        accent === acc.key ? "border-primary font-semibold text-foreground" : "border-border text-muted-foreground"
                      }`}
                    >
                      <span className={`h-3 w-3 rounded-full ${acc.bg}`} />
                      {acc.label}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>)
}
