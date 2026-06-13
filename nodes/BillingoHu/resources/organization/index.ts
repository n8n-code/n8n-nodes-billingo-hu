import type { INodeProperties } from 'n8n-workflow';

export const organizationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Organization"
					]
				}
			},
			"options": [
				{
					"name": "Get Organization Data",
					"value": "Get Organization Data",
					"action": "Retrieve a organization data.",
					"description": "Retrieves the data of organization.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/organization"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /organization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organization"
					],
					"operation": [
						"Get Organization Data"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api_key (header: X-API-KEY)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organization"
					],
					"operation": [
						"Get Organization Data"
					]
				}
			}
		},
];
