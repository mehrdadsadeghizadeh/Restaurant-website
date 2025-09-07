import React from 'react'
import Header from '../../components/header/Header'
import TopFoods from '../../components/topfoods/TopFoods'
import ChefsSuggestion from '../../components/ChefsSuggestion/ChefsSuggestion'
import Recipe from '../../components/recipe/Recipe'
import SendingServices from '../../components/sendingServices/SendingServices'
import ContactChef from '../../components/contactChef/ContactChef'
import TableReservation from '../../components/tableReservation/TableReservation'

export default function home() {
  return (
    <>
    <Header />
    <TopFoods />
    <ChefsSuggestion />
    <Recipe />
    <SendingServices />
     <ContactChef />
    <TableReservation />
    </>
  )
}
