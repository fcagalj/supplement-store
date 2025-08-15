import { ThemeToggle } from '@/components/ui/theme-toggle';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-foreground">SuppleMint</h1>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-card text-card-foreground p-6 rounded-lg border shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Design System Ready</h2>
            <p className="text-muted-foreground">
              Theme system with light/dark mode support is now configured.
            </p>
          </div>

          <div className="bg-card text-card-foreground p-6 rounded-lg border shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Inter Font</h2>
            <p className="text-muted-foreground">
              Google Fonts Inter is loaded with CSS variables for typography.
            </p>
          </div>

          <div className="bg-card text-card-foreground p-6 rounded-lg border shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Components</h2>
            <p className="text-muted-foreground">
              Base UI components and providers are ready for Step 3.
            </p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-secondary text-secondary-foreground rounded-lg">
          <p className="text-sm">
            🎨 <strong>Step 2 Complete:</strong> Design system setup is ready! Use the theme toggle
            above to test light/dark mode switching.
          </p>
        </div>
      </div>
    </div>
  );
}
