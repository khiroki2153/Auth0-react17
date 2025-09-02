import React, { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
const domain = import.meta.env.VITE_AUTH0_DOMAIN;

function App() {
  const { loginWithRedirect,
					logout,
					user,
					isAuthenticated,
					isLoading, 
					error,
					getAccessTokenWithPopup,
					getAccessTokenSilently
					} = useAuth0();

  // 現在のアクセストークンを保存するstate
	const [accessToken, setAccessToken] = useState(null);
	// トークンの比較結果を保存するstate
	const [comparisonResult, setComparisonResult] = useState('');

	const handleGetTokenClick = async (isSilent) => {
    try {
      // 1. まず現在のトークンを一時的に保持しておく
      const currentToken = accessToken;

      // 2. Auth0から新しい（またはキャッシュされた）トークンを取得
			let newToken;
			if(isSilent == 0) {
      newToken = await getAccessTokenWithPopup({
													audience: `https://${domain}/api/v2/`,
													scope: "read:current_user",
												});
			} else if (isSilent == 1) { 
      newToken = await getAccessTokenSilently({
													audience: `https://${domain}/api/v2/`,
													scope: "read:current_user",
												});
			} else if (isSilent == 2) { 
      newToken = await getAccessTokenSilently({
													audience: `https://${domain}/api/v2/`,
													scope: "read:current_user",
													ignoreCache: true,
												});
			}

      // 3. 取得したトークンでstateを更新
      setAccessToken(newToken);

      // 4. 最初の取得でなければ、新旧トークンを比較する
      if (currentToken) {
        if (currentToken === newToken) {
          setComparisonResult('✅ トークンは同じでした。(キャッシュから取得)');
        } else {
          setComparisonResult('🔄 新しいトークンに更新されました！');
        }
      } else {
        setComparisonResult('🔑 トークンを初めて取得しました。');
      }

    } catch (e) {
      console.error(e);
      setComparisonResult(`❌ トークンの取得に失敗しました: ${e.message}`);
    }
  };

  if (error) {
    return <div>Oops... {error.message}</div>;
  }

  if (isLoading) {
    return <div align="center">Loading...</div>;
  }


  return (
    <div className="App">
<header className="App-header">
			<h1>Auth0 with React17</h1>
			{!isAuthenticated && (
				<button onClick={() => loginWithRedirect()}>Login</button>
			)}

			{isAuthenticated && (
          <div>
            <img src={user.picture} alt={user.name} className="user-avatar" />
            <h2>ようこそ, {user.name} さん</h2>
            <p>メールアドレス: {user.email}</p>

            <button
              onClick={() => logout({ returnTo: window.location.origin })}
            >
              Logout
            </button>

            {comparisonResult && (
              <p style={{ marginTop: '20px' }}>{comparisonResult}</p>
            )}

            {/* アクセストークン表示エリア */}
            <div className="token-container">
              <h3>アクセストークン:</h3>
              {accessToken ? (
                <pre className="token-display">{accessToken}</pre>
              ) : (
                <p>まだ取得していません。</p>
              )}
						</div>
            <button onClick={() => {handleGetTokenClick(0)}}>
							popup
            </button>
            <button onClick={() => {handleGetTokenClick(1)}}>
							getAccessToken
            </button>
            <button onClick={() => {handleGetTokenClick(2)}}>
							ignoreCache
            </button>
          </div>
        )}

			</header>
    </div>
  );
}

export default App;
