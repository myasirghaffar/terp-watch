import React from "react";

const BlogSkeleton = () => {
  return (
    <div class="mx-auto w-full max-w-sm  ">
      <div class=" animate-pulse space-x-4">
        <div class="size-10   bg-gray-200 w-full h-72 rounded-3xl "></div>
        <div class="flex-1  py-3">
          <div class="space-y-4">
            <div class="grid grid-cols-3 gap-4">
              <div class="col-span-1 h-3 rounded bg-gray-200"></div>
              <div class="col-span-2 h-3 rounded bg-gray-200"></div>
            </div>
            <div class="h-5 rounded bg-gray-200"></div>
            <div class="h-3 rounded bg-gray-200"></div>
            <div class="h-3 rounded bg-gray-200"></div>
            <div class="h-3 rounded bg-gray-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogSkeleton;
