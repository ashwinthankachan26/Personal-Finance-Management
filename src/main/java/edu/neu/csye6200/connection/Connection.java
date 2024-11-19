package edu.neu.csye6200.connection;

import org.springframework.boot.jdbc.DataSourceBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class Connection {
    @Bean
    public Connection dataSource() {
        return (Connection) DataSourceBuilder.create()
                .url("jdbc:sqlserver://your_server_name_or_ip:1433;databaseName=your_database_name")
                .username("your_username")
                .password("your_password")
                .driverClassName("com.microsoft.sqlserver.jdbc.SQLServerDriver")
                .build();
    }
}
