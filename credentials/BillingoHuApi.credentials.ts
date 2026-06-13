import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class BillingoHuApi implements ICredentialType {
        name = 'N8nDevBillingoHuApi';

        displayName = 'Billingo Hu API';

        icon: Icon = { light: 'file:../nodes/BillingoHu/billingo-hu.svg', dark: 'file:../nodes/BillingoHu/billingo-hu.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.billingo.hu/v3',
                        required: true,
                        placeholder: 'https://api.billingo.hu/v3',
                        description: 'The base URL of your Billingo Hu API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-API-KEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
