import React from 'react'
import Skeleton from './Skelton'

function PageSkeleton() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-10 w-56" />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>

            <Skeleton className="h-72 w-full" />
        </div>
    )
}

export default PageSkeleton