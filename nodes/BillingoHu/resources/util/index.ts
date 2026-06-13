import type { INodeProperties } from 'n8n-workflow';

export const utilDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Util"
					]
				}
			},
			"options": [
				{
					"name": "Get ID",
					"value": "Get ID",
					"action": "Convert legacy ID to v3 ID.",
					"description": "Retrieves the API v3 ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/utils/convert-legacy-id/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /utils/convert-legacy-id/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Util"
					],
					"operation": [
						"Get ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Util"
					],
					"operation": [
						"Get ID"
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
						"Util"
					],
					"operation": [
						"Get ID"
					]
				}
			}
		},
];
