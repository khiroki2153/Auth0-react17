import React from 'react';
import ReactDOM from 'react-dom';
import { Auth0Provider } from "@auth0/auth0-react";
import App from './App';

const domain = import.meta.env.VITE_AUTH0_DOMAIN;
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;

// HTMLの #root の中に App コンポーネントを描画する
ReactDOM.render(
  <React.StrictMode>
				<Auth0Provider
				domain={domain}
				clientId={clientId}
				redirectUri={window.location.origin}
				>
					<App />
				</Auth0Provider>
  </React.StrictMode>, 
	document.getElementById('root')
);
