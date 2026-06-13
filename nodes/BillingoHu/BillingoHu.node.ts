import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { bankAccountDescription } from './resources/bank-account';
import { currencyDescription } from './resources/currency';
import { documentDescription } from './resources/document';
import { documentBlockDescription } from './resources/document-block';
import { organizationDescription } from './resources/organization';
import { partnerDescription } from './resources/partner';
import { productDescription } from './resources/product';
import { utilDescription } from './resources/util';

export class BillingoHu implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Billingo Hu',
                name: 'N8nDevBillingoHu',
                icon: { light: 'file:./billingo-hu.svg', dark: 'file:./billingo-hu.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Billingo API v3 REST documentation with resource-oriented URLs, JSON requests and responses.',
                defaults: { name: 'Billingo Hu' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevBillingoHuApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Bank Account",
					"value": "Bank Account",
					"description": "BankAccount object represents your bank account information."
				},
				{
					"name": "Currency",
					"value": "Currency",
					"description": ""
				},
				{
					"name": "Document",
					"value": "Document",
					"description": "Document object represents your invoice."
				},
				{
					"name": "Document Block",
					"value": "Document Block",
					"description": "DocumentBlock object represents your invoice pad."
				},
				{
					"name": "Organization",
					"value": "Organization",
					"description": ""
				},
				{
					"name": "Partner",
					"value": "Partner",
					"description": "Partner object represents your client."
				},
				{
					"name": "Product",
					"value": "Product",
					"description": "Product object represents your document's product."
				},
				{
					"name": "Util",
					"value": "Util",
					"description": ""
				}
			],
			"default": ""
		},
		...bankAccountDescription,
		...currencyDescription,
		...documentDescription,
		...documentBlockDescription,
		...organizationDescription,
		...partnerDescription,
		...productDescription,
		...utilDescription
                ],
        };
}
