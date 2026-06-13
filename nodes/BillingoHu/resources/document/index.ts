import type { INodeProperties } from 'n8n-workflow';

export const documentDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					]
				}
			},
			"options": [
				{
					"name": "List Document",
					"value": "List Document",
					"action": "List all documents",
					"description": "Returns a list of your documents. The documents are returned sorted by creation date, with the most recent documents appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents"
						}
					}
				},
				{
					"name": "Create Document",
					"value": "Create Document",
					"action": "Create a document",
					"description": "Create a new document. Returns a document object if the create is succeded.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/documents"
						}
					}
				},
				{
					"name": "Get Document",
					"value": "Get Document",
					"action": "Retrieve a document",
					"description": "Retrieves the details of an existing document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Cancel Document",
					"value": "Cancel Document",
					"action": "Cancel a document",
					"description": "Cancel a document. Returns a cancellation document object if the cancellation is succeded.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/documents/{{$parameter[\"id\"]}}/cancel"
						}
					}
				},
				{
					"name": "Create Document From Proforma",
					"value": "Create Document From Proforma",
					"action": "Create a document from proforma.",
					"description": "Create a new document from proforma. Returns a document object if the create is succeded.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/documents/{{$parameter[\"id\"]}}/create-from-proforma"
						}
					}
				},
				{
					"name": "Download Document",
					"value": "Download Document",
					"action": "Download a document in PDF format.",
					"description": "Download a document. Returns a document in PDF format.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/{{$parameter[\"id\"]}}/download"
						}
					}
				},
				{
					"name": "Get Online Szamla Status",
					"value": "Get Online Szamla Status",
					"action": "Retrieve a document Online Számla status",
					"description": "Retrieves the details of an existing document status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/{{$parameter[\"id\"]}}/online-szamla"
						}
					}
				},
				{
					"name": "Delete Payment",
					"value": "Delete Payment",
					"action": "Delete all payment history on document",
					"description": "Delete all exist payment history on document.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/documents/{{$parameter[\"id\"]}}/payments"
						}
					}
				},
				{
					"name": "Get Payment",
					"value": "Get Payment",
					"action": "Retrieve a payment histroy",
					"description": "Retrieves the details of payment history an existing document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/{{$parameter[\"id\"]}}/payments"
						}
					}
				},
				{
					"name": "Update Payment",
					"value": "Update Payment",
					"action": "Update payment history",
					"description": "Update payment history an existing document. Returns a payment history object if the update is succeded.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/documents/{{$parameter[\"id\"]}}/payments"
						}
					}
				},
				{
					"name": "Get Public URL",
					"value": "Get Public URL",
					"action": "Retrieve a document download public url.",
					"description": "Retrieves public url to download an existing document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/{{$parameter[\"id\"]}}/public-url"
						}
					}
				},
				{
					"name": "Send Document",
					"value": "Send Document",
					"action": "Send invoice to given email adresses.",
					"description": "Returns a list of emails, where the invoice is sent.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/documents/{{$parameter[\"id\"]}}/send"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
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
						"Document"
					],
					"operation": [
						"List Document"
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
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Block ID",
			"name": "block_id",
			"description": "Filter documents by the identifier of your DocumentBlock.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "block_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Partner ID",
			"name": "partner_id",
			"description": "Filter documents by the identifier of your Partner.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "partner_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Payment Method",
			"name": "payment_method",
			"description": "Filter documents by PaymentMethod value.",
			"default": "cash",
			"type": "options",
			"options": [
				{
					"name": "Aruhitel",
					"value": "aruhitel"
				},
				{
					"name": "Bankcard",
					"value": "bankcard"
				},
				{
					"name": "Barion",
					"value": "barion"
				},
				{
					"name": "Barter",
					"value": "barter"
				},
				{
					"name": "Cash",
					"value": "cash"
				},
				{
					"name": "Cash On Delivery",
					"value": "cash_on_delivery"
				},
				{
					"name": "Coupon",
					"value": "coupon"
				},
				{
					"name": "Elore Utalas",
					"value": "elore_utalas"
				},
				{
					"name": "Ep Kartya",
					"value": "ep_kartya"
				},
				{
					"name": "Kompenzacio",
					"value": "kompenzacio"
				},
				{
					"name": "Levonas",
					"value": "levonas"
				},
				{
					"name": "Online Bankcard",
					"value": "online_bankcard"
				},
				{
					"name": "Payoneer",
					"value": "payoneer"
				},
				{
					"name": "Paypal",
					"value": "paypal"
				},
				{
					"name": "Paypal Utolag",
					"value": "paypal_utolag"
				},
				{
					"name": "Payu",
					"value": "payu"
				},
				{
					"name": "Pick Pack Pont",
					"value": "pick_pack_pont"
				},
				{
					"name": "Postai Csekk",
					"value": "postai_csekk"
				},
				{
					"name": "Postautalvany",
					"value": "postautalvany"
				},
				{
					"name": "Skrill",
					"value": "skrill"
				},
				{
					"name": "Szep Card",
					"value": "szep_card"
				},
				{
					"name": "Transferwise",
					"value": "transferwise"
				},
				{
					"name": "Upwork",
					"value": "upwork"
				},
				{
					"name": "Utalvany",
					"value": "utalvany"
				},
				{
					"name": "Valto",
					"value": "valto"
				},
				{
					"name": "Wire Transfer",
					"value": "wire_transfer"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "payment_method",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Payment Status",
			"name": "payment_status",
			"description": "Filter documents by PaymentStatus value.",
			"default": "paid",
			"type": "options",
			"options": [
				{
					"name": "Expired",
					"value": "expired"
				},
				{
					"name": "None",
					"value": "none"
				},
				{
					"name": "Outstanding",
					"value": "outstanding"
				},
				{
					"name": "Paid",
					"value": "paid"
				},
				{
					"name": "Partially Paid",
					"value": "partially_paid"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "payment_status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "start_date",
			"description": "Filter documents by date.",
			"default": "2020-05-15",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "end_date",
			"description": "Filter documents by date.",
			"default": "2020-05-15",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Start Number",
			"name": "start_number",
			"description": "Starting number of the document, should not contain year or any other formatting. Required if `start_year` given",
			"default": "1",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "End Number",
			"name": "end_number",
			"description": "Ending number of the document, should not contain year or any other formatting. Required if `end_year` given",
			"default": "10",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "end_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Start Year",
			"name": "start_year",
			"description": "Year for `start_number` parameter. Required if `start_number` given.",
			"default": "2020",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "End Year",
			"name": "end_year",
			"description": "Year for `end_number` parameter. Required if `end_number` given.",
			"default": "2020",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "end_year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"List Document"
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
						"Document"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "POST /documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Bank Account ID",
			"name": "bank_account_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "bank_account_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Block ID",
			"name": "block_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "block_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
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
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Conversion Rate",
			"name": "conversion_rate",
			"type": "number",
			"default": "1",
			"routing": {
				"send": {
					"property": "conversion_rate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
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
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Due Date",
			"name": "due_date",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "due_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Electronic",
			"name": "electronic",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "electronic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fulfillment Date",
			"name": "fulfillment_date",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "fulfillment_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language",
			"name": "language",
			"type": "options",
			"default": "de",
			"options": [
				{
					"name": "De",
					"value": "de"
				},
				{
					"name": "En",
					"value": "en"
				},
				{
					"name": "Fr",
					"value": "fr"
				},
				{
					"name": "Hr",
					"value": "hr"
				},
				{
					"name": "Hu",
					"value": "hu"
				},
				{
					"name": "It",
					"value": "it"
				},
				{
					"name": "Ro",
					"value": "ro"
				},
				{
					"name": "Sk",
					"value": "sk"
				}
			],
			"routing": {
				"send": {
					"property": "language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Paid",
			"name": "paid",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "paid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Partner ID",
			"name": "partner_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "partner_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Payment Method",
			"name": "payment_method",
			"type": "options",
			"default": "aruhitel",
			"options": [
				{
					"name": "Aruhitel",
					"value": "aruhitel"
				},
				{
					"name": "Bankcard",
					"value": "bankcard"
				},
				{
					"name": "Barion",
					"value": "barion"
				},
				{
					"name": "Barter",
					"value": "barter"
				},
				{
					"name": "Cash",
					"value": "cash"
				},
				{
					"name": "Cash On Delivery",
					"value": "cash_on_delivery"
				},
				{
					"name": "Coupon",
					"value": "coupon"
				},
				{
					"name": "Elore Utalas",
					"value": "elore_utalas"
				},
				{
					"name": "Ep Kartya",
					"value": "ep_kartya"
				},
				{
					"name": "Kompenzacio",
					"value": "kompenzacio"
				},
				{
					"name": "Levonas",
					"value": "levonas"
				},
				{
					"name": "Online Bankcard",
					"value": "online_bankcard"
				},
				{
					"name": "Payoneer",
					"value": "payoneer"
				},
				{
					"name": "Paypal",
					"value": "paypal"
				},
				{
					"name": "Paypal Utolag",
					"value": "paypal_utolag"
				},
				{
					"name": "Payu",
					"value": "payu"
				},
				{
					"name": "Pick Pack Pont",
					"value": "pick_pack_pont"
				},
				{
					"name": "Postai Csekk",
					"value": "postai_csekk"
				},
				{
					"name": "Postautalvany",
					"value": "postautalvany"
				},
				{
					"name": "Skrill",
					"value": "skrill"
				},
				{
					"name": "Szep Card",
					"value": "szep_card"
				},
				{
					"name": "Transferwise",
					"value": "transferwise"
				},
				{
					"name": "Upwork",
					"value": "upwork"
				},
				{
					"name": "Utalvany",
					"value": "utalvany"
				},
				{
					"name": "Valto",
					"value": "valto"
				},
				{
					"name": "Wire Transfer",
					"value": "wire_transfer"
				}
			],
			"routing": {
				"send": {
					"property": "payment_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"mediated_service\": false,\n  \"without_financial_fulfillment\": false\n}",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "advance",
			"options": [
				{
					"name": "Advance",
					"value": "advance"
				},
				{
					"name": "Draft",
					"value": "draft"
				},
				{
					"name": "Invoice",
					"value": "invoice"
				},
				{
					"name": "Proforma",
					"value": "proforma"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Vendor ID",
			"name": "vendor_id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "vendor_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document"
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
						"Document"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "GET /documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Get Document"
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
						"Document"
					],
					"operation": [
						"Get Document"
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
						"Document"
					],
					"operation": [
						"Get Document"
					]
				}
			}
		},
		{
			"displayName": "POST /documents/{id}/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Cancel Document"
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
						"Document"
					],
					"operation": [
						"Cancel Document"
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
						"Document"
					],
					"operation": [
						"Cancel Document"
					]
				}
			}
		},
		{
			"displayName": "POST /documents/{id}/create-from-proforma",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Create Document From Proforma"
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
						"Document"
					],
					"operation": [
						"Create Document From Proforma"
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
						"Document"
					],
					"operation": [
						"Create Document From Proforma"
					]
				}
			}
		},
		{
			"displayName": "GET /documents/{id}/download",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Download Document"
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
						"Document"
					],
					"operation": [
						"Download Document"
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
						"Document"
					],
					"operation": [
						"Download Document"
					]
				}
			}
		},
		{
			"displayName": "GET /documents/{id}/online-szamla",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Get Online Szamla Status"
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
						"Document"
					],
					"operation": [
						"Get Online Szamla Status"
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
						"Document"
					],
					"operation": [
						"Get Online Szamla Status"
					]
				}
			}
		},
		{
			"displayName": "DELETE /documents/{id}/payments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Delete Payment"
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
						"Document"
					],
					"operation": [
						"Delete Payment"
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
						"Document"
					],
					"operation": [
						"Delete Payment"
					]
				}
			}
		},
		{
			"displayName": "GET /documents/{id}/payments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Get Payment"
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
						"Document"
					],
					"operation": [
						"Get Payment"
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
						"Document"
					],
					"operation": [
						"Get Payment"
					]
				}
			}
		},
		{
			"displayName": "PUT /documents/{id}/payments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Update Payment"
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
						"Document"
					],
					"operation": [
						"Update Payment"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Update Payment"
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
						"Document"
					],
					"operation": [
						"Update Payment"
					]
				}
			}
		},
		{
			"displayName": "GET /documents/{id}/public-url",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Get Public URL"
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
						"Document"
					],
					"operation": [
						"Get Public URL"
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
						"Document"
					],
					"operation": [
						"Get Public URL"
					]
				}
			}
		},
		{
			"displayName": "POST /documents/{id}/send",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Document"
					],
					"operation": [
						"Send Document"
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
						"Document"
					],
					"operation": [
						"Send Document"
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
						"Document"
					],
					"operation": [
						"Send Document"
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
						"Document"
					],
					"operation": [
						"Send Document"
					]
				}
			}
		},
];
