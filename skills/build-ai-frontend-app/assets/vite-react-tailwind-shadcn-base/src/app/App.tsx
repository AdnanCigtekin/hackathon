import { ArrowRight, Sparkles } from 'lucide-react';
import { Badge } from '../shared/ui/badge';
import { Button } from '../shared/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../shared/ui/card';
import { EmptyState } from '../shared/ui/empty-state';
import { Input } from '../shared/ui/input';

const principles = [
  'Local shadcn-style primitives',
  'Token-first Tailwind theme',
  'Accessible Radix-ready interactions',
  'Feature folders by domain',
];

export function App() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,var(--brand-glow),transparent_38%),linear-gradient(135deg,var(--background),var(--background-muted))] px-6 py-8 text-foreground">
      <section className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-5 rounded-[2rem] border border-border bg-card/85 p-8 shadow-2xl shadow-slate-950/10 backdrop-blur md:p-12">
          <Badge className="w-fit">AI-ready frontend base</Badge>
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-black tracking-tight text-balance md:text-6xl">
                Build product UI from reusable primitives, not one-off prompt soup.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                React, TypeScript, Tailwind CSS, shadcn-style local components, and Radix-ready interaction patterns.
              </p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Start with tokens</CardTitle>
                <CardDescription>Change the product feel from one CSS layer.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input aria-label="Product name" placeholder="Name this product" />
                <Button className="w-full">
                  Generate first feature <ArrowRight className="size-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-4">
          {principles.map((principle) => (
            <Card key={principle}>
              <CardHeader>
                <Sparkles className="size-5 text-primary" />
                <CardTitle className="text-base">{principle}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>

        <EmptyState
          title="Add your first domain feature"
          description="Create src/features/<domain> and compose shared UI primitives with real loading, error, and empty states."
          action={<Button variant="secondary">Create feature shell</Button>}
        />
      </section>
    </main>
  );
}
