import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { GRAPHQL_ENDPOINT } from './endpoint';

// ---------------------------------------------------------------------------
// Configuración centralizada de Apollo Client v4.
// MSW construye respuestas simuladas sin el campo __typename que agrega un
// servidor GraphQL real; addTypename: false evita advertencias innecesarias.
// ---------------------------------------------------------------------------
export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
  cache: new InMemoryCache({
    addTypename: false,
  }),
});
