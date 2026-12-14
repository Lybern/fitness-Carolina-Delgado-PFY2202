import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint';

/**
 * Crea una instancia aislada de Apollo Client por prueba para evitar
 * contaminación de caché entre casos de prueba.
 */
export function crearClienteApollo() {
  return new ApolloClient({
    link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
    cache: new InMemoryCache({ addTypename: false }),
  });
}

/**
 * Renderiza un componente dentro de MemoryRouter (y ApolloProvider opcional)
 * usando la opción `wrapper` para preservar los contextos al usar `rerender`.
 */
export function renderizar(ui, { initialEntries = ['/'], conApollo = false } = {}) {
  const cliente = conApollo ? crearClienteApollo() : null;

  function Wrapper({ children }) {
    const contenido = conApollo ? (
      <ApolloProvider client={cliente}>{children}</ApolloProvider>
    ) : (
      children
    );
    return <MemoryRouter initialEntries={initialEntries}>{contenido}</MemoryRouter>;
  }

  return render(ui, { wrapper: Wrapper });
}
