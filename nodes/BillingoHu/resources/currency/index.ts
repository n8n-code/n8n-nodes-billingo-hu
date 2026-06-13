import type { INodeProperties } from 'n8n-workflow';

export const currencyDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Currency"
					]
				}
			},
			"options": [
				{
					"name": "Get Conversion Rate",
					"value": "Get Conversion Rate",
					"action": "Get currencies exchange rate.",
					"description": "Return with the exchange value of given currencies.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/currencies"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /currencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Currency"
					],
					"operation": [
						"Get Conversion Rate"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"required": true,
			"default": "AUD",
			"type": "options",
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
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currency"
					],
					"operation": [
						"Get Conversion Rate"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"required": true,
			"default": "AUD",
			"type": "options",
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
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Currency"
					],
					"operation": [
						"Get Conversion Rate"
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
						"Currency"
					],
					"operation": [
						"Get Conversion Rate"
					]
				}
			}
		},
];
