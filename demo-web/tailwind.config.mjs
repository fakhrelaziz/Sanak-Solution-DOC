import animate from "tailwindcss-animate";
export default {content:["./src/**/*.{ts,tsx}"],theme:{extend:{
  colors:{border:"hsl(var(--border))",input:"hsl(var(--input))",ring:"hsl(var(--ring))",background:"hsl(var(--background))",foreground:"hsl(var(--foreground))",
    primary:{DEFAULT:"hsl(var(--primary))",foreground:"hsl(var(--primary-foreground))"},secondary:{DEFAULT:"hsl(var(--secondary))",foreground:"hsl(var(--secondary-foreground))"},
    destructive:{DEFAULT:"hsl(var(--destructive))",foreground:"hsl(var(--destructive-foreground))"},muted:{DEFAULT:"hsl(var(--muted))",foreground:"hsl(var(--muted-foreground))"},
    accent:{DEFAULT:"hsl(var(--accent))",foreground:"hsl(var(--accent-foreground))"},popover:{DEFAULT:"hsl(var(--popover))",foreground:"hsl(var(--popover-foreground))"},
    card:{DEFAULT:"hsl(var(--card))",foreground:"hsl(var(--card-foreground))"}},
  borderRadius:{lg:"var(--radius)",md:"calc(var(--radius) - 2px)",sm:"calc(var(--radius) - 4px)"},
  keyframes:{
    rise:{"0%":{opacity:"0",transform:"translateY(6px)"},"100%":{opacity:"1",transform:"none"}},
    toast:{"0%":{opacity:"0",transform:"translateY(12px) scale(.96)"},"100%":{opacity:"1",transform:"none"}},
    flash:{"0%":{boxShadow:"0 0 0 0 rgba(99,102,241,.55)",backgroundColor:"#eef2ff"},"70%":{boxShadow:"0 0 0 10px rgba(99,102,241,0)"},"100%":{boxShadow:"0 0 0 0 rgba(99,102,241,0)"}}},
  animation:{rise:"rise .25s ease-out both",toast:"toast .22s ease-out both",flash:"flash 1.6s ease-out 2"}}},plugins:[animate]};
