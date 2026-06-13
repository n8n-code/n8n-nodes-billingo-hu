import type { INodeProperties } from 'n8n-workflow';

export const productDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					]
				}
			},
			"options": [
				{
					"name": "List Product",
					"value": "List Product",
					"action": "List all product",
					"description": "Returns a list of your products. The partners are returned sorted by creation date, with the most recent partners appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products"
						}
					}
				},
				{
					"name": "Create Product",
					"value": "Create Product",
					"action": "Create a product",
					"description": "Create a new product. Returns a product object if the create is succeded.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products"
						}
					}
				},
				{
					"name": "Delete Product",
					"value": "Delete Product",
					"action": "Delete a product",
					"description": "Delete an existing product.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/products/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Product",
					"value": "Get Product",
					"action": "Retrieve a product",
					"description": "Retrieves the details of an existing product.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Product",
					"value": "Update Product",
					"action": "Update a product",
					"description": "Update an existing product. Returns a product object if the update is succeded.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/products/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"List Product"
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
						"Product"
					],
					"operation": [
						"List Product"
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
						"Product"
					],
					"operation": [
						"List Product"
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
						"Product"
					],
					"operation": [
						"List Product"
					]
				}
			}
		},
		{
			"displayName": "POST /products",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Create Product"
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
						"Product"
					],
					"operation": [
						"Create Product"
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
						"Product"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "General Ledger Taxcode",
			"name": "general_ledger_taxcode",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "general_ledger_taxcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Create Product"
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
						"Product"
					],
					"operation": [
						"Create Product"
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
						"Product"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Net Unit Price",
			"name": "net_unit_price",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "net_unit_price",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Unit",
			"name": "unit",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "unit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vat",
			"name": "vat",
			"type": "options",
			"default": "0%",
			"options": [
				{
					"name": "0",
					"value": "0%"
				},
				{
					"name": "1",
					"value": "1%"
				},
				{
					"name": "10",
					"value": "10%"
				},
				{
					"name": "11",
					"value": "11%"
				},
				{
					"name": "12",
					"value": "12%"
				},
				{
					"name": "13",
					"value": "13%"
				},
				{
					"name": "14",
					"value": "14%"
				},
				{
					"name": "15",
					"value": "15%"
				},
				{
					"name": "16",
					"value": "16%"
				},
				{
					"name": "17",
					"value": "17%"
				},
				{
					"name": "18",
					"value": "18%"
				},
				{
					"name": "19",
					"value": "19%"
				},
				{
					"name": "2",
					"value": "2%"
				},
				{
					"name": "20",
					"value": "20%"
				},
				{
					"name": "21",
					"value": "21%"
				},
				{
					"name": "22",
					"value": "22%"
				},
				{
					"name": "23",
					"value": "23%"
				},
				{
					"name": "24",
					"value": "24%"
				},
				{
					"name": "25",
					"value": "25%"
				},
				{
					"name": "26",
					"value": "26%"
				},
				{
					"name": "27",
					"value": "27%"
				},
				{
					"name": "3",
					"value": "3%"
				},
				{
					"name": "4",
					"value": "4%"
				},
				{
					"name": "5",
					"value": "5%"
				},
				{
					"name": "6",
					"value": "6%"
				},
				{
					"name": "7",
					"value": "7%"
				},
				{
					"name": "8",
					"value": "8%"
				},
				{
					"name": "9",
					"value": "9%"
				},
				{
					"name": "AAM",
					"value": "AAM"
				},
				{
					"name": "AM",
					"value": "AM"
				},
				{
					"name": "EU",
					"value": "EU"
				},
				{
					"name": "EUK",
					"value": "EUK"
				},
				{
					"name": "F AFA",
					"value": "F.AFA"
				},
				{
					"name": "FAD",
					"value": "FAD"
				},
				{
					"name": "K AFA",
					"value": "K.AFA"
				},
				{
					"name": "MAA",
					"value": "MAA"
				},
				{
					"name": "TAM",
					"value": "TAM"
				},
				{
					"name": "AKK",
					"value": "ÁKK"
				},
				{
					"name": "ATHK",
					"value": "ÁTHK"
				}
			],
			"routing": {
				"send": {
					"property": "vat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Create Product"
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
						"Product"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "DELETE /products/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Delete Product"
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
						"Product"
					],
					"operation": [
						"Delete Product"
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
						"Product"
					],
					"operation": [
						"Delete Product"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Get Product"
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
						"Product"
					],
					"operation": [
						"Get Product"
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
						"Product"
					],
					"operation": [
						"Get Product"
					]
				}
			}
		},
		{
			"displayName": "PUT /products/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Update Product"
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
						"Product"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Update Product"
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
						"Product"
					],
					"operation": [
						"Update Product"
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
						"Product"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "General Ledger Taxcode",
			"name": "general_ledger_taxcode",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "general_ledger_taxcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Update Product"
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
						"Product"
					],
					"operation": [
						"Update Product"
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
						"Product"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Net Unit Price",
			"name": "net_unit_price",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "net_unit_price",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Unit",
			"name": "unit",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "unit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vat",
			"name": "vat",
			"type": "options",
			"default": "0%",
			"options": [
				{
					"name": "0",
					"value": "0%"
				},
				{
					"name": "1",
					"value": "1%"
				},
				{
					"name": "10",
					"value": "10%"
				},
				{
					"name": "11",
					"value": "11%"
				},
				{
					"name": "12",
					"value": "12%"
				},
				{
					"name": "13",
					"value": "13%"
				},
				{
					"name": "14",
					"value": "14%"
				},
				{
					"name": "15",
					"value": "15%"
				},
				{
					"name": "16",
					"value": "16%"
				},
				{
					"name": "17",
					"value": "17%"
				},
				{
					"name": "18",
					"value": "18%"
				},
				{
					"name": "19",
					"value": "19%"
				},
				{
					"name": "2",
					"value": "2%"
				},
				{
					"name": "20",
					"value": "20%"
				},
				{
					"name": "21",
					"value": "21%"
				},
				{
					"name": "22",
					"value": "22%"
				},
				{
					"name": "23",
					"value": "23%"
				},
				{
					"name": "24",
					"value": "24%"
				},
				{
					"name": "25",
					"value": "25%"
				},
				{
					"name": "26",
					"value": "26%"
				},
				{
					"name": "27",
					"value": "27%"
				},
				{
					"name": "3",
					"value": "3%"
				},
				{
					"name": "4",
					"value": "4%"
				},
				{
					"name": "5",
					"value": "5%"
				},
				{
					"name": "6",
					"value": "6%"
				},
				{
					"name": "7",
					"value": "7%"
				},
				{
					"name": "8",
					"value": "8%"
				},
				{
					"name": "9",
					"value": "9%"
				},
				{
					"name": "AAM",
					"value": "AAM"
				},
				{
					"name": "AM",
					"value": "AM"
				},
				{
					"name": "EU",
					"value": "EU"
				},
				{
					"name": "EUK",
					"value": "EUK"
				},
				{
					"name": "F AFA",
					"value": "F.AFA"
				},
				{
					"name": "FAD",
					"value": "FAD"
				},
				{
					"name": "K AFA",
					"value": "K.AFA"
				},
				{
					"name": "MAA",
					"value": "MAA"
				},
				{
					"name": "TAM",
					"value": "TAM"
				},
				{
					"name": "AKK",
					"value": "ÁKK"
				},
				{
					"name": "ATHK",
					"value": "ÁTHK"
				}
			],
			"routing": {
				"send": {
					"property": "vat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Update Product"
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
						"Product"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
];
