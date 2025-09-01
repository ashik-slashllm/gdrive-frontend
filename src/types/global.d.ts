declare module '*.svg' {
  const content: any;
  export default content;
}

interface Window {
  google: {
    accounts: {
      oauth2: {
        initTokenClient: (config: {
          client_id: string;
          scope: string;
          callback: (response: { access_token?: string }) => void;
        }) => {
          requestAccessToken: () => void;
        };
        revoke: (token: string, callback: () => void) => void;
        getToken: () => { access_token?: string } | null;
      };
    };
  };
}

declare const gapi: {
  client: {
    init: (config: { apiKey: string; discoveryDocs: string[] }) => Promise<void>;
    drive: {
      files: {
        list: (config: any) => Promise<any>;
        create: (config: any) => Promise<any>;
      };
    };
  };
  auth: {
    getToken: () => { access_token: string };
  };
  load: (api: string, callback: () => void) => void;
};
