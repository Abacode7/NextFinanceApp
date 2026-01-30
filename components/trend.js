import { useFormatCurrency } from "@/hooks/use-format-currency";
import { useMemo } from "react";
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'

export default function Trend({type, amount, previousAmount}){

    const colors = {
        "Income": "text-green-700 dark:text-green-300",
        "Expense": "text-red-700 dark:text-red-300",
        "Investment": "text-indigo-700 dark:text-indigo-300",
        "Savings": "text-yellow-700 dark:text-yellow-300"
    }

    const calculatePercentageDifference = (amount, previousAmount) => {
        if(previousAmount == 0) return 0;
        return ((amount - previousAmount) / previousAmount) * 100;
    }

    const percentageChange = useMemo(
        () => calculatePercentageDifference(amount, previousAmount).toFixed(0), 
        [amount, previousAmount]
    )

    return (<div>
        <div className={`font-semibold ${colors[type]}`}>{type}</div>
        <div className="font-semibold text-2xl mb-2">{useFormatCurrency(amount)}</div>
        <div className="flex items-center space-x-1 text-sm">
            {percentageChange >= 0 && <ArrowUpRight className="text-green-700 dark:text-green-300" ></ArrowUpRight>}
            {percentageChange < 0 && <ArrowDownLeft className="text-red-700 dark:text-red-300" ></ArrowDownLeft>}
            <div>{percentageChange}% vs last period</div>
        </div>
    </div>)
}