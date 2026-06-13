import type { INodeProperties } from 'n8n-workflow';

export const partnerDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					]
				}
			},
			"options": [
				{
					"name": "List Partner",
					"value": "List Partner",
					"action": "List all partners",
					"description": "Returns a list of your partners. The partners are returned sorted by creation date, with the most recent partners appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/partners"
						}
					}
				},
				{
					"name": "Create Partner",
					"value": "Create Partner",
					"action": "Create a partner",
					"description": "Create a new partner. Returns a partner object if the create is succeded.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/partners"
						}
					}
				},
				{
					"name": "Delete Partner",
					"value": "Delete Partner",
					"action": "Delete a partner",
					"description": "Delete an existing partner.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/partners/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Partner",
					"value": "Get Partner",
					"action": "Retrieve a partner",
					"description": "Retrieves the details of an existing partner.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/partners/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Partner",
					"value": "Update Partner",
					"action": "Update a partner",
					"description": "Update an existing partner. Returns a partner object if the update is succeded.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/partners/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /partners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"List Partner"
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
						"Partner"
					],
					"operation": [
						"List Partner"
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
						"Partner"
					],
					"operation": [
						"List Partner"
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
						"Partner"
					],
					"operation": [
						"List Partner"
					]
				}
			}
		},
		{
			"displayName": "POST /partners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "Account Number",
			"name": "account_number",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "account_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "Emails",
			"name": "emails",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "General Ledger Number",
			"name": "general_ledger_number",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "general_ledger_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "Iban",
			"name": "iban",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "iban",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "Phone",
			"name": "phone",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "phone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "Swift",
			"name": "swift",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "swift",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "Taxcode",
			"name": "taxcode",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "taxcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Create Partner"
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
						"Partner"
					],
					"operation": [
						"Create Partner"
					]
				}
			}
		},
		{
			"displayName": "DELETE /partners/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Delete Partner"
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
						"Partner"
					],
					"operation": [
						"Delete Partner"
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
						"Partner"
					],
					"operation": [
						"Delete Partner"
					]
				}
			}
		},
		{
			"displayName": "GET /partners/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Get Partner"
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
						"Partner"
					],
					"operation": [
						"Get Partner"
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
						"Partner"
					],
					"operation": [
						"Get Partner"
					]
				}
			}
		},
		{
			"displayName": "PUT /partners/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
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
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"displayName": "Account Number",
			"name": "account_number",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "account_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"displayName": "Emails",
			"name": "emails",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"displayName": "General Ledger Number",
			"name": "general_ledger_number",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "general_ledger_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"displayName": "Iban",
			"name": "iban",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "iban",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"displayName": "Phone",
			"name": "phone",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "phone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"displayName": "Swift",
			"name": "swift",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "swift",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
		{
			"displayName": "Taxcode",
			"name": "taxcode",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "taxcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partner"
					],
					"operation": [
						"Update Partner"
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
						"Partner"
					],
					"operation": [
						"Update Partner"
					]
				}
			}
		},
];
