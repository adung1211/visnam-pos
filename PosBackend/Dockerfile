# /PosBackend/Dockerfile

# Stage 1: Build
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["PosBackend.csproj", "."]
RUN dotnet restore "./PosBackend.csproj"
COPY . .
RUN dotnet publish "PosBackend.csproj" -c Release -o /app/publish

# Stage 2: Run
FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 5209
ENTRYPOINT ["dotnet", "PosBackend.dll"]