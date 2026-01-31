import PageHeader from "@/components/page-header";
import Trend from "@/components/trend";
import Button from "@/components/button"
import Label from "@/components/label"
import Select from "@/components/select"
import Input from "@/components/input"
import TransactionItem from "@/components/transaction-item"
import TransactionSummaryItem from "@/components/transaction-summary-item"
import Separator from "@/components/separator";
import Skeleton from "@/components/skeleton";
import TransactionListFallback from "../dashboard/components/transaction-list-fallback";

export default function PlaygroundPage(){
    return (
        <main className="space-y-8">
            <h1 className="mt-8 text-4xl">Playground</h1>

            <div>
                <h2 className="mb-2 text-lg font-mono">PageHeader</h2>
                <hr className="mb-2 border-gray-200 dark:border-gray-800"></hr>
                <PageHeader></PageHeader>
            </div>

            <div>
                <h2 className="mb-2 text-lg font-mono">Trend</h2>
                <hr className="mb-2 border-gray-200 dark:border-gray-800"></hr>
                <div className="flex space-x-8">
                    <Trend type="Income" amount={1000} previousAmount={900}></Trend>
                    <Trend type="Expense" amount={500} previousAmount={900}></Trend>
                    <Trend type="Investment" amount={10000} previousAmount={900}></Trend>
                    <Trend type="Savings" amount={1000} previousAmount={9000}></Trend>
                </div>
            </div>

            <div>
                <h2 className="mb-4 text-lg font-mono">TransactionItem</h2>
                <hr className="mb-4 border-gray-200 dark:border-gray-800" />
                <div className="space-y-4">
                    <TransactionItem type="Income" description="Salary" amount={2000} />
                    <TransactionItem type="Expense" category="Food" description="Going out to eat" amount={29} />
                    <TransactionItem type="Saving" description="For children" amount={500} />
                    <TransactionItem type="Investment" description="In Microsoft" amount={9000} />
                </div>
            </div>

            <div>
                <h2 className="mb-4 text-lg font-mono">TransactionSummaryItem + TransactionItem</h2>
                <hr className="mb-4 border-gray-200 dark:border-gray-800" />
                <div className="space-y-4">
                    <TransactionSummaryItem date="2024-05-01" amount={3500} />
                    <hr className="mb-4 border-gray-200 dark:border-gray-800" />
                    <TransactionItem type="Income" description="Salary" amount={2000} />
                    <TransactionItem type="Expense" category="Food" description="Going out to eat" amount={29} />
                    <TransactionItem type="Saving" description="For children" amount={500} />
                    <TransactionItem type="Investment" description="In Microsoft" amount={9000} />
                </div>
            </div>

            <div>
                <h2 className="mb-2 text-lg font-mono">Buttons</h2>
                <hr className="mb-2 border-gray-200 dark:border-gray-800"></hr>
                <div className="flex space-x-4">
                    <Button>Hello</Button>
                    <Button variant="outline">Hello</Button>
                    <Button variant="ghost">Hello</Button>

                    <Button size="xs">Hello</Button>
                    <Button size="sm">Hello</Button>
                    <Button size="lg">Hello</Button>
                </div>
            </div>

            <div>
                <h2 className="mb-4 text-lg font-mono">Forms</h2>
                <hr className="mb-4 border-gray-200 dark:border-gray-800" />
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label className="mb-1">Your name</Label>
                        <Input type="text" placeholder="Type something in here..." />
                    </div>

                    <div>
                        <Label className="mb-1">City</Label>
                        <Select>
                            <option>Warsaw</option>
                            <option>Berlin</option>
                            <option>London</option>
                        </Select>
                    </div>

                    <div className="flex items-center">
                        <Input type="checkbox" id="terms" />
                        <Label className="ml-2" htmlFor="terms">Accept terms</Label>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="mb-4 text-lg font-mono">Loading Skeleton</h2>
                <Separator />
                <div className="space-y-8">
                <div className="flex space-x-4">
                    <Skeleton />
                    <Skeleton />
                    <Skeleton />
                </div>

                <div className="space-y-4">
                    <Skeleton />
                    <Skeleton />
                    <Skeleton />
                </div>
                </div>
            </div>

            <div>
                <h2 className="mb-4 text-lg font-mono">TransactionListFallback</h2>
                <Separator></Separator>
                <TransactionListFallback></TransactionListFallback>
            </div>
        </main>
    )
}