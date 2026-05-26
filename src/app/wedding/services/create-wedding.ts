import { CreateWeddingRequest } from "../dtos/create-wedding/create-wedding.request.dto";

export class CreateWeddingService {
    async execute(input: CreateWeddingRequest): Promise<string> {
        //validar

        //adicionar ao banco

        //retornar uuid
        return "In construction"
    }
}