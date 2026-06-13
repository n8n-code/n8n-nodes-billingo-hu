import type { INodeProperties } from 'n8n-workflow';

export const bankAccountDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					]
				}
			},
			"options": [
				{
					"name": "List Bank Account",
					"value": "List Bank Account",
					"action": "List all bank account",
					"description": "Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recent bank account appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/bank-accounts"
						}
					}
				},
				{
					"name": "Create Bank Account",
					"value": "Create Bank Account",
					"action": "Create a bank account",
					"description": "Create a new bank account. Returns a bank account object if the create is succeded.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/bank-accounts"
						}
					}
				},
				{
					"name": "Delete Bank Account",
					"value": "Delete Bank Account",
					"action": "Delete a bank account",
					"description": "Delete an existing bank account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/bank-accounts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Bank Account",
					"value": "Get Bank Account",
					"action": "Retrieve a bank account",
					"description": "Retrieves the details of an existing bank account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/bank-accounts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Bank Account",
					"value": "Update Bank Account",
					"action": "Update a bank account",
					"description": "Update an existing bank accounts. Returns a bank account object if the update is succeded.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/bank-accounts/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /bank-accounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"List Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"List Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"List Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"List Bank Account"
					]
				}
			}
		},
		{
			"displayName": "POST /bank-accounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"required": true,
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
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"displayName": "Account Number Iban",
			"name": "account_number_iban",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "account_number_iban",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Currency",
			"name": "currency",
			"type": "options",
			"default": "AUD",
			"options": [
				{
					"name": "AUD",
					"value": "AUD"
				},
				{
					"name": "BGN",
					"value": "BGN"
				},
				{
					"name": "BRL",
					"value": "BRL"
				},
				{
					"name": "CAD",
					"value": "CAD"
				},
				{
					"name": "CHF",
					"value": "CHF"
				},
				{
					"name": "CNY",
					"value": "CNY"
				},
				{
					"name": "CZK",
					"value": "CZK"
				},
				{
					"name": "DKK",
					"value": "DKK"
				},
				{
					"name": "EUR",
					"value": "EUR"
				},
				{
					"name": "GBP",
					"value": "GBP"
				},
				{
					"name": "HKD",
					"value": "HKD"
				},
				{
					"name": "HRK",
					"value": "HRK"
				},
				{
					"name": "HUF",
					"value": "HUF"
				},
				{
					"name": "IDR",
					"value": "IDR"
				},
				{
					"name": "ILS",
					"value": "ILS"
				},
				{
					"name": "INR",
					"value": "INR"
				},
				{
					"name": "ISK",
					"value": "ISK"
				},
				{
					"name": "JPY",
					"value": "JPY"
				},
				{
					"name": "KRW",
					"value": "KRW"
				},
				{
					"name": "LTL",
					"value": "LTL"
				},
				{
					"name": "LVL",
					"value": "LVL"
				},
				{
					"name": "MXN",
					"value": "MXN"
				},
				{
					"name": "MYR",
					"value": "MYR"
				},
				{
					"name": "NOK",
					"value": "NOK"
				},
				{
					"name": "NZD",
					"value": "NZD"
				},
				{
					"name": "PHP",
					"value": "PHP"
				},
				{
					"name": "PLN",
					"value": "PLN"
				},
				{
					"name": "RON",
					"value": "RON"
				},
				{
					"name": "RSD",
					"value": "RSD"
				},
				{
					"name": "RUB",
					"value": "RUB"
				},
				{
					"name": "SEK",
					"value": "SEK"
				},
				{
					"name": "SGD",
					"value": "SGD"
				},
				{
					"name": "THB",
					"value": "THB"
				},
				{
					"name": "TRY",
					"value": "TRY"
				},
				{
					"name": "UAH",
					"value": "UAH"
				},
				{
					"name": "USD",
					"value": "USD"
				},
				{
					"name": "ZAR",
					"value": "ZAR"
				}
			],
			"routing": {
				"send": {
					"property": "currency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"displayName": "Need Qr",
			"name": "need_qr",
			"type": "boolean",
			"default": "false",
			"routing": {
				"send": {
					"property": "need_qr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"displayName": "DELETE /bank-accounts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Delete Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Delete Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Delete Bank Account"
					]
				}
			}
		},
		{
			"displayName": "GET /bank-accounts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Get Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Get Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Get Bank Account"
					]
				}
			}
		},
		{
			"displayName": "PUT /bank-accounts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
		{
			"required": true,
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
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
		{
			"displayName": "Account Number Iban",
			"name": "account_number_iban",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "account_number_iban",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Currency",
			"name": "currency",
			"type": "options",
			"default": "AUD",
			"options": [
				{
					"name": "AUD",
					"value": "AUD"
				},
				{
					"name": "BGN",
					"value": "BGN"
				},
				{
					"name": "BRL",
					"value": "BRL"
				},
				{
					"name": "CAD",
					"value": "CAD"
				},
				{
					"name": "CHF",
					"value": "CHF"
				},
				{
					"name": "CNY",
					"value": "CNY"
				},
				{
					"name": "CZK",
					"value": "CZK"
				},
				{
					"name": "DKK",
					"value": "DKK"
				},
				{
					"name": "EUR",
					"value": "EUR"
				},
				{
					"name": "GBP",
					"value": "GBP"
				},
				{
					"name": "HKD",
					"value": "HKD"
				},
				{
					"name": "HRK",
					"value": "HRK"
				},
				{
					"name": "HUF",
					"value": "HUF"
				},
				{
					"name": "IDR",
					"value": "IDR"
				},
				{
					"name": "ILS",
					"value": "ILS"
				},
				{
					"name": "INR",
					"value": "INR"
				},
				{
					"name": "ISK",
					"value": "ISK"
				},
				{
					"name": "JPY",
					"value": "JPY"
				},
				{
					"name": "KRW",
					"value": "KRW"
				},
				{
					"name": "LTL",
					"value": "LTL"
				},
				{
					"name": "LVL",
					"value": "LVL"
				},
				{
					"name": "MXN",
					"value": "MXN"
				},
				{
					"name": "MYR",
					"value": "MYR"
				},
				{
					"name": "NOK",
					"value": "NOK"
				},
				{
					"name": "NZD",
					"value": "NZD"
				},
				{
					"name": "PHP",
					"value": "PHP"
				},
				{
					"name": "PLN",
					"value": "PLN"
				},
				{
					"name": "RON",
					"value": "RON"
				},
				{
					"name": "RSD",
					"value": "RSD"
				},
				{
					"name": "RUB",
					"value": "RUB"
				},
				{
					"name": "SEK",
					"value": "SEK"
				},
				{
					"name": "SGD",
					"value": "SGD"
				},
				{
					"name": "THB",
					"value": "THB"
				},
				{
					"name": "TRY",
					"value": "TRY"
				},
				{
					"name": "UAH",
					"value": "UAH"
				},
				{
					"name": "USD",
					"value": "USD"
				},
				{
					"name": "ZAR",
					"value": "ZAR"
				}
			],
			"routing": {
				"send": {
					"property": "currency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
		{
			"displayName": "Need Qr",
			"name": "need_qr",
			"type": "boolean",
			"default": "false",
			"routing": {
				"send": {
					"property": "need_qr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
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
						"Bank Account"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
];
