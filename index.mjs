import awsLite from '@aws-lite/client'

const aws = await awsLite({
  region: 'eu-west-1',
  plugins: [ import('@aws-lite/s3') ]
})

const foo = await aws.S3.ListBuckets()
console.log(foo)
