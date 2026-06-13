import type { INodeProperties } from 'n8n-workflow';

export const documentBlockDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Document Block"
					]
				}
			},
			"options": [
				{
					"name": "List Document Block",
					"value": "List Document Block",
					"action": "List all document blocks",
					"description": "Returns a list of your document blocks. The document blocks are returned sorted by creation date, with the most recent document blocks appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/document-blocks"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /document-blocks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document Block"
					],
					"operation": [
						"List Document Block"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"default": "1",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document Block"
					],
					"operation": [
						"List Document Block"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"default": 25,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document Block"
					],
					"operation": [
						"List Document Block"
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
						"Document Block"
					],
					"operation": [
						"List Document Block"
					]
				}
			}
		},
];
