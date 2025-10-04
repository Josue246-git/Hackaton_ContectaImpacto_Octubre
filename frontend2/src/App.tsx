import { Route, Switch } from "wouter";
import "./index.css";

// Pages
import { Home } from "./pages/Home";
import { PlantillaMaker } from "./pages/PlantillaMaker";
import PlantillasCreate from "./pages/plantillas/create";
import { Dashboard } from "./pages/Dashboard";

export function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/plantilla-maker" component={PlantillaMaker} />
      <Route path="/plantillas/create" component={PlantillasCreate} />
      <Route>404 - Not Found</Route>
    </Switch>
  );
}

export default App;
