import { RecoilRoot } from "recoil";
import LinkRoutes from "./routes/LinkRoutes";
import { Toaster } from "./components/ui/sonner";

import AppRoutes from "./route/AppRoutes";

function App() {
  return (
    <div>
      <Toaster />
      <AppRoutes />
    </div>
  );
}
export default App;
