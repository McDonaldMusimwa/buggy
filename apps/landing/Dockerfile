FROM mcr.microsoft.com/dotnet/sdk:10.0 AS development
WORKDIR /src
COPY Platform.Landing.csproj ./
RUN dotnet restore Platform.Landing.csproj
COPY . .
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
CMD ["dotnet", "watch", "run", "--project", "Platform.Landing.csproj", "--no-launch-profile", "--urls", "http://0.0.0.0:8080"]

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY Platform.Landing.csproj ./
RUN dotnet restore Platform.Landing.csproj
COPY . .
RUN dotnet publish Platform.Landing.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "Platform.Landing.dll"]
