import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ExplainabilityProvider } from './context/ExplainabilityContext';

export default function App() {
  return (
    <ExplainabilityProvider>
      <RouterProvider router={router} />
    </ExplainabilityProvider>
  );
}