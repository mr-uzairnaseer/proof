import{g as n}from"./index.BNNhHMqn.js";import"./entry.qjsOf_yc.js";var e=n`# Query for connects + ad credits transactions with pagination
query getConnectsPaymentsTransactions($input: ConnectsPaymentsTransactionsInput!, $pagination: Pagination) {
  connectsPaymentsTransactions(input: $input, pagination: $pagination) {
    transactions {
      reasonId
      amount
      reference
      createdDateTime
      transactionType
      jobPost {
        id
        title
      }
      personApplied {
        id
        nid
        name
        photoUrl
      }
      personCreated {
        id
        nid
        name
        photoUrl
      }
      personBeneficiary {
        id
        nid
        name
        photoUrl
      }
      connectsTransaction {
        id
        amount
        runningTotal
      }
      adCreditsTransaction {
        id
        total {
          rawValue
          currency
          displayValue
        }
        entries {
          account {
            activeThruDate
          }
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
`;export{e as default};
//# sourceMappingURL=https://upwork-usw2-staging-assets-jsmaps.s3.us-west-2.amazonaws.com/MonetizationUiNuxt/_nuxt/getConnectsPaymentsTransactions.DKCcJHP0.js.map
