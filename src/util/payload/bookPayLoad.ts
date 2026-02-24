export const bookPayload = (userId: string, isbn: string) => ({
  userId: userId,
  collectionOfIsbns: [
    {
      isbn: isbn
    }
  ]
});