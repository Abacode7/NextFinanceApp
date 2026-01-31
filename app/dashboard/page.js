import { Suspense } from "react";
import TransactionList from "./components/transaction-list";
import TransactionListFallback from "./components/transaction-list-fallback";

export default function DashboardPage(){
    return (<>
    <Suspense fallback={<TransactionListFallback></TransactionListFallback>}>
        <TransactionList></TransactionList>
    </Suspense>
    </>)
}